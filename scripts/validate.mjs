#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = path.join(ROOT, 'skills');

const errors = [];
const warnings = [];
let checkedFiles = 0;

function rel(p) {
  return path.relative(ROOT, p).replace(/\\/g, '/');
}

function walkFiles(dir, ignoreDirs = new Set(['.git', 'node_modules', 'dist', '.vite'])) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, ignoreDirs));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return null;
  const map = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    map[key] = val;
  }
  return map;
}

function extractCssCodeBlocks(markdown) {
  const blocks = [];
  const regex = /```css\r?\n([\s\S]*?)```/g;
  let m;
  while ((m = regex.exec(markdown)) !== null) {
    blocks.push(m[1]);
  }
  return blocks;
}

function stripCodeBlocks(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, '');
}

// 1. Check for empty stray files across repository
for (const file of walkFiles(ROOT)) {
  const stat = fs.statSync(file);
  if (stat.size === 0) {
    errors.push(`Empty 0-byte file found: ${rel(file)}`);
  }
}

// 2. Validate Claude plugin manifests
for (const manifestRel of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) {
  const manifestPath = path.join(ROOT, manifestRel);
  if (!fs.existsSync(manifestPath)) {
    errors.push(`Missing Claude plugin manifest: ${manifestRel}`);
    continue;
  }
  checkedFiles++;
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (!parsed.name || !parsed.description) {
      errors.push(`${manifestRel}: missing required "name" or "description"`);
    }
    if (parsed.icon) {
      const iconPath = path.resolve(ROOT, parsed.icon);
      if (!fs.existsSync(iconPath)) {
        errors.push(`${manifestRel}: icon path does not exist (${parsed.icon})`);
      }
    }
    if (Array.isArray(parsed.plugins)) {
      for (const p of parsed.plugins) {
        const srcPath = path.resolve(ROOT, p.source || '.');
        if (!fs.existsSync(srcPath)) {
          errors.push(`${manifestRel}: plugin source does not exist (${p.source})`);
        }
      }
    }
  } catch (err) {
    errors.push(`${manifestRel}: invalid JSON (${err.message})`);
  }
}

// 3. Discover & validate every skill directory
if (!fs.existsSync(SKILLS_DIR)) {
  errors.push('Missing skills/ directory at repository root');
}

const skillDirs = fs
  .readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const skillName of skillDirs) {
  if (!/^[a-z0-9-]+$/.test(skillName)) {
    errors.push(`skills/${skillName}: directory name must match ^[a-z0-9-]+$`);
  }

  const dirPath = path.join(SKILLS_DIR, skillName);
  const skillFile = path.join(dirPath, 'SKILL.md');
  if (!fs.existsSync(skillFile)) {
    errors.push(`skills/${skillName}: missing SKILL.md`);
    continue;
  }

  const mdFiles = fs.readdirSync(dirPath).filter((f) => f.endsWith('.md'));
  for (const mdName of mdFiles) {
    const mdPath = path.join(dirPath, mdName);
    checkedFiles++;
    const content = fs.readFileSync(mdPath, 'utf8');

    if (content.trim().length < 100) {
      errors.push(`${rel(mdPath)}: content is unexpectedly short (< 100 chars)`);
    }

    if (mdName === 'SKILL.md') {
      const fm = parseFrontmatter(content);
      if (!fm) {
        errors.push(`${rel(mdPath)}: missing YAML frontmatter (--- ... ---)`);
      } else {
        if (fm.name !== skillName) {
          errors.push(
            `${rel(mdPath)}: frontmatter name "${fm.name}" does not match folder "${skillName}"`
          );
        }
        if (!fm.description || fm.description.length < 25) {
          errors.push(`${rel(mdPath)}: frontmatter description missing or too short (< 25 chars)`);
        }
        if (
          fm['disable-model-invocation'] !== undefined &&
          fm['disable-model-invocation'] !== 'true' &&
          fm['disable-model-invocation'] !== 'false'
        ) {
          errors.push(
            `${rel(mdPath)}: disable-model-invocation must be boolean true or false`
          );
        }
      }
    }

    const bodyWithoutFm = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    if (!/^#\s+\S+/m.test(bodyWithoutFm)) {
      errors.push(`${rel(mdPath)}: missing top-level "# Heading"`);
    }

    // Check anti-regression: entrance @keyframes with transform + fill-mode forwards/both
    for (const cssBlock of extractCssCodeBlocks(content)) {
      const hasTransformKeyframe =
        /@keyframes\s+\w+[\s\S]*?transform\s*:\s*(translate|scale)/i.test(cssBlock);
      const hasForwardsOrBoth =
        /animation\s*:[^;]*\b(forwards|both)\b/i.test(cssBlock) ||
        /animation-fill-mode\s*:\s*(forwards|both)\b/i.test(cssBlock);
      const isBadExample = /\/\*\s*(Bad|Wrong|Trap|Avoid)/i.test(cssBlock);
      if (hasTransformKeyframe && hasForwardsOrBoth && !isBadExample) {
        errors.push(
          `${rel(mdPath)}: CSS recipe pairs transform @keyframes with forwards/both fill-mode (traps position: fixed descendants; use backwards)`
        );
      }
    }

    // Check outdated Swift 6.4 contradiction
    if (/Swift 6\.4,\s*which has not shipped|Swift 6\.4\s*\(\*\*unreleased\*\*|Swift 6\.4 — unreleased/i.test(content)) {
      errors.push(`${rel(mdPath)}: contains outdated "Swift 6.4 unreleased/not shipped" contradiction`);
    }
  }
}

// 4. Validate Markdown links & relative skill references across root docs + skills
const rootMarkdownFiles = ['README.md', 'ui-cheatsheet.md', 'performance-cheatsheet.md', 'AGENTS.md']
  .map((f) => path.join(ROOT, f))
  .filter((p) => fs.existsSync(p));

const allMarkdownToCheck = [
  ...rootMarkdownFiles,
  ...walkFiles(SKILLS_DIR).filter((p) => p.endsWith('.md')),
];

for (const mdPath of allMarkdownToCheck) {
  const raw = fs.readFileSync(mdPath, 'utf8');
  const prose = stripCodeBlocks(raw);
  const baseDir = path.dirname(mdPath);

  // Standard markdown links: [text](target)
  const linkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while ((m = linkRegex.exec(prose)) !== null) {
    const rawTarget = m[1].trim().split(/\s+/)[0];
    if (
      !rawTarget ||
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:') ||
      rawTarget.startsWith('#')
    ) {
      continue;
    }
    const cleanTarget = rawTarget.split('#')[0];
    const resolved = path.resolve(baseDir, cleanTarget);
    if (!fs.existsSync(resolved)) {
      errors.push(`${rel(mdPath)}: broken relative link -> ${rawTarget}`);
    }
  }

  // Inline code relative references like `../choreograph/SKILL.md`
  const inlinePathRegex = /`(\.\.?\/[a-zA-Z0-9_./-]+\.md)`/g;
  while ((m = inlinePathRegex.exec(prose)) !== null) {
    const resolved = path.resolve(baseDir, m[1]);
    if (!fs.existsSync(resolved)) {
      errors.push(`${rel(mdPath)}: broken inline skill path -> ${m[1]}`);
    }
  }
}

// 5. Verify README.md and ask-emil router cover every skill directory
const readmeContent = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const routerPath = path.join(SKILLS_DIR, 'ask-emil', 'SKILL.md');
const routerContent = fs.existsSync(routerPath) ? fs.readFileSync(routerPath, 'utf8') : '';

for (const skillName of skillDirs) {
  const inReadme =
    readmeContent.includes(`skills/${skillName}`) ||
    readmeContent.includes(`[${skillName}]`) ||
    readmeContent.includes(`\`${skillName}\``);
  if (!inReadme) {
    errors.push(`README.md does not list skill "${skillName}"`);
  }

  if (skillName !== 'ask-emil' && routerContent) {
    const inRouter =
      routerContent.includes(`/${skillName}`) || routerContent.includes(`\`${skillName}\``);
    if (!inRouter) {
      errors.push(`skills/ask-emil/SKILL.md router does not reference skill "${skillName}"`);
    }
  }
}

if (warnings.length > 0) {
  console.warn(`Warnings (${warnings.length}):`);
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`Skill-pro validation FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}

console.log(
  `✓ Skill-pro validation passed: ${skillDirs.length} skills (${checkedFiles} files verified, 0 broken links, 0 contradictions).`
);
