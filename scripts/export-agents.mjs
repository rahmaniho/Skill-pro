#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = path.join(ROOT, 'skills');
const INTEGRATIONS_DIR = path.join(ROOT, 'integrations');

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');

function getArgValue(flag) {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null;
}

const installAgent = getArgValue('--install'); // cursor | copilot | windsurf | agents
const installDest = getArgValue('--dest');

const CATEGORY_MAP = {
  'ask-emil': 'Router & Taste Loop',
  'learn-taste': 'Router & Taste Loop',
  'emil-design-eng': 'Foundations & References',
  'apple-design': 'Foundations & References',
  'animation-vocabulary': 'Foundations & References',
  'typography-craft': 'Visual Craft, Layout & RTL',
  'surfaces-and-dark-mode': 'Visual Craft, Layout & RTL',
  'layout-and-optical-alignment': 'Visual Craft, Layout & RTL',
  'rtl-and-i18n': 'Visual Craft, Layout & RTL',
  'forms-and-states': 'Visual Craft, Layout & RTL',
  'accessibility-craft': 'Visual Craft, Layout & RTL',
  prototype: 'Motion, Gestures & Prototyping',
  'pick-ui-library': 'Motion, Gestures & Prototyping',
  animate: 'Motion, Gestures & Prototyping',
  'modern-web-motion': 'Motion, Gestures & Prototyping',
  choreograph: 'Motion, Gestures & Prototyping',
  gestures: 'Motion, Gestures & Prototyping',
  'animate-expo': 'Motion, Gestures & Prototyping',
  'animate-swiftui': 'Motion, Gestures & Prototyping',
  'write-swift': 'Motion, Gestures & Prototyping',
  'ask-sonner': 'Motion, Gestures & Prototyping',
  'review-animations': 'Review, QA & Performance',
  'improve-animations': 'Review, QA & Performance',
  'find-animation-opportunities': 'Review, QA & Performance',
  'remove-animations': 'Review, QA & Performance',
  'animation-performance': 'Review, QA & Performance',
  'mobile-native': 'Review, QA & Performance',
  'break-ui': 'Review, QA & Performance',
};

const NEW_IN_SKILL_PRO = new Set([
  'typography-craft',
  'surfaces-and-dark-mode',
  'layout-and-optical-alignment',
  'rtl-and-i18n',
  'forms-and-states',
  'accessibility-craft',
  'modern-web-motion',
  'animate-swiftui',
]);

function globsForSkill(name) {
  if (name === 'write-swift' || name === 'animate-swiftui') {
    return '**/*.swift';
  }
  if (name === 'animate-expo') {
    return '**/*.{tsx,jsx,ts,js}';
  }
  if (
    [
      'typography-craft',
      'surfaces-and-dark-mode',
      'layout-and-optical-alignment',
      'rtl-and-i18n',
      'mobile-native',
      'modern-web-motion',
      'animate',
      'animation-performance',
    ].includes(name)
  ) {
    return '**/*.{css,scss,tsx,jsx,vue,svelte,astro,html}';
  }
  return '**/*.{tsx,jsx,ts,js,vue,svelte,css,html}';
}

function parseSkill(skillName) {
  const dir = path.join(SKILLS_DIR, skillName);
  const raw = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const fm = {};
  let body = raw;
  if (fmMatch) {
    for (const line of fmMatch[1].split(/\r?\n/)) {
      const idx = line.indexOf(':');
      if (idx !== -1) {
        fm[line.slice(0, idx).trim()] = line
          .slice(idx + 1)
          .trim()
          .replace(/^['"]|['"]$/g, '');
      }
    }
    body = fmMatch[2].trim();
  }

  // Strip the interactive "Initial Response" greeting block for passive IDE rule exports
  const bodyForRule = body
    .replace(/## Initial Response[\s\S]*?(?=\n## |\nA |\nHow |\nEvery |\nOne |\nFlipping |\nForms |\nAccessibility |\nAgents |\nA browser )/m, '')
    .trim();

  const companions = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && f !== 'SKILL.md')
    .sort()
    .map((f) => ({
      name: f,
      content: fs.readFileSync(path.join(dir, f), 'utf8').trim(),
    }));

  const titleMatch = body.match(/^#\s+(.+)$/m);

  return {
    name: skillName,
    title: titleMatch ? titleMatch[1].trim() : skillName,
    description: fm.description || '',
    manualOnly: fm['disable-model-invocation'] === 'true',
    category: CATEGORY_MAP[skillName] || 'General',
    isNewInSkillPro: NEW_IN_SKILL_PRO.has(skillName),
    globs: globsForSkill(skillName),
    body,
    bodyForRule,
    companions,
    lineCount:
      raw.split(/\r?\n/).length +
      companions.reduce((acc, c) => acc + c.content.split(/\r?\n/).length, 0),
  };
}

function parseMarkdownTable(md) {
  const lines = md
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|'));
  if (lines.length < 3) return [];
  const headers = lines[0]
    .split('|')
    .slice(1, -1)
    .map((h) => h.trim());
  const rows = [];
  for (let i = 2; i < lines.length; i++) {
    const cells = lines[i]
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.length === headers.length) {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cells[idx];
      });
      rows.push(obj);
    }
  }
  return rows;
}

function parseVocabulary(vocabSkillBody) {
  const terms = [];
  let currentSection = 'General';
  for (const line of vocabSkillBody.split(/\r?\n/)) {
    const secMatch = line.match(/^###\s+(.+)$/);
    if (secMatch) {
      currentSection = secMatch[1].split('—')[0].trim();
      continue;
    }
    const termMatch = line.match(/^-\s+\*\*(.+?)\*\*\s+—\s+(.+)$/);
    if (termMatch) {
      terms.push({
        term: termMatch[1].trim(),
        definition: termMatch[2].trim(),
        category: currentSection,
      });
    }
  }
  return terms;
}

const skillNames = fs
  .readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const skills = skillNames.map(parseSkill);

// Build AGENTS.md
function buildAgentsMd() {
  const grouped = new Map();
  for (const s of skills) {
    if (!grouped.has(s.category)) grouped.set(s.category, []);
    grouped.get(s.category).push(s);
  }

  let out = `# AGENTS.md — Skill-pro Design Engineering System

> Auto-generated by \`npm run export\` from \`skills/*/SKILL.md\`. Do not edit by hand.

When building, styling, animating, localizing, or reviewing any user interface in a project equipped with **Skill-pro**, follow these core non-negotiables and load the matching specialized skill from \`skills/<name>/SKILL.md\` before writing code.

## Core Design-Engineering Non-Negotiables

1. **Restraint & Frequency Gate:** Never animate 100+/day actions (keyboard shortcuts, command palettes, tab switches, focus rings). UI animations stay under \`300ms\` (modals, drawers, sheets, and Sonner toasts are the only documented exceptions).
2. **Custom Easing & Physicality:** Never use \`ease-in\` on UI. Use strong custom curves (\`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)\`, \`--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)\`, \`--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)\`). Never animate from \`scale(0)\` — start at \`scale(0.95)\` + \`opacity: 0\`. Anchor popovers/menus to their trigger (\`transform-origin\`), keeping modals \`center\`.
3. **Compositor Performance & Containing Blocks:** Animate \`transform\` and \`opacity\` (never \`transition: all\` or layout props). Use \`animation-fill-mode: backwards\` (not \`forwards\`/\`both\`) on entrance wrappers with \`transform\` so \`position: fixed\` descendants are never trapped inside an identity matrix.
4. **Typography & Surfaces:** Track display headings tighter (\`-0.02em\` to \`-0.035em\`), cap body measure at \`65ch\`, and enforce \`font-variant-numeric: tabular-nums\` on changing or aligned numbers. Prefer \`1px\` semi-transparent borders/rings over chalky hex borders; in dark mode, express elevation with surface lightness steps rather than light drop-shadows.
5. **Optical Geometry & Touch:** Match nested radii concentrically (\`R_inner = max(0px, R_outer - padding)\`), give pressables \`scale(0.97)\` on \`:active\`, keep \`>= 44×44px\` touch targets, gate \`:hover\` inside \`@media (hover: hover) and (pointer: fine)\`, and use \`16px\`+ mobile inputs with \`100dvh\`/\`100svh\`.
6. **RTL, Forms & Accessibility:** Use CSS logical properties (\`inline-start\`/\`end\`), \`letter-spacing: 0\` on Arabic/Persian scripts, and \`<bdi>\` around embedded LTR tokens. Validate forms on \`blur\` first ("reward early, punish late"), stack loading button spinners in \`grid-area: 1 / 1\`, and honor \`prefers-reduced-motion\`, \`prefers-reduced-transparency\`, and \`prefers-contrast\`.

## Specialized Skill Directory (${skills.length} Skills)

Read the full \`SKILL.md\` (and any companion \`RECIPES.md\` / \`STANDARDS.md\` / \`CATALOG.md\`) when a task touches its domain:

`;

  for (const [cat, items] of grouped.entries()) {
    out += `### ${cat}\n\n`;
    out += `| Skill | Path | When to Load |\n| --- | --- | --- |\n`;
    for (const s of items) {
      const companions = s.companions.length
        ? ` *(+ ${s.companions.map((c) => c.name).join(', ')})*`
        : '';
      out += `| **\`${s.name}\`** | \`skills/${s.name}/SKILL.md\`${companions} | ${s.description.replace(/\|/g, '\\|')} |\n`;
    }
    out += `\n`;
  }

  return out.trimEnd() + '\n';
}

// Build Cursor .mdc rules
function buildCursorRule(skill) {
  const safeDesc = skill.description.replace(/"/g, '\\"');
  let content = `---
description: "${safeDesc}"
globs: "${skill.globs}"
alwaysApply: ${skill.name === 'emil-design-eng' ? 'true' : 'false'}
---

${skill.bodyForRule}
`;
  if (skill.companions.length > 0) {
    for (const c of skill.companions) {
      content += `\n---\n\n<!-- Companion file: ${c.name} -->\n\n${c.content}\n`;
    }
  }
  return content;
}

// Build GitHub Copilot instructions
function buildCopilotInstructions(agentsMd) {
  return agentsMd.replace(
    '# AGENTS.md — Skill-pro Design Engineering System',
    '# GitHub Copilot Instructions — Skill-pro Design Engineering System'
  );
}

function buildCopilotScopedInstruction(skill) {
  const safeApplyTo = skill.globs;
  return `---
applyTo: "${safeApplyTo}"
---

<!-- Skill-pro: ${skill.name} -->
${skill.bodyForRule}
`;
}

// Build Windsurf .windsurfrules
function buildWindsurfRules(agentsMd) {
  return agentsMd.replace(
    '# AGENTS.md — Skill-pro Design Engineering System',
    '# Windsurf Rules — Skill-pro Design Engineering System'
  );
}

// Build structured catalog JSON for Playground & CLI tooling
function buildCatalogJson() {
  const uiCheatsheet = parseMarkdownTable(
    fs.readFileSync(path.join(ROOT, 'ui-cheatsheet.md'), 'utf8')
  );
  const perfCheatsheet = parseMarkdownTable(
    fs.readFileSync(path.join(ROOT, 'performance-cheatsheet.md'), 'utf8')
  );
  const vocabSkill = skills.find((s) => s.name === 'animation-vocabulary');
  const vocabulary = vocabSkill ? parseVocabulary(vocabSkill.body) : [];

  return (
    JSON.stringify(
      {
        name: 'Skill-pro',
        repository: 'rahmaniho/Skill-pro',
        upstream: 'emilkowalski/skills',
        skillCount: skills.length,
        vocabularyCount: vocabulary.length,
        skills: skills.map((s) => ({
          name: s.name,
          title: s.title,
          description: s.description,
          category: s.category,
          isNewInSkillPro: s.isNewInSkillPro,
          manualOnly: s.manualOnly,
          globs: s.globs,
          lineCount: s.lineCount,
          companions: s.companions.map((c) => c.name),
          markdown: s.body,
        })),
        uiCheatsheet,
        perfCheatsheet,
        vocabulary,
      },
      null,
      2
    ) + '\n'
  );
}

const plannedFiles = new Map();
const agentsMdContent = buildAgentsMd();

plannedFiles.set(path.join(ROOT, 'AGENTS.md'), agentsMdContent);
plannedFiles.set(
  path.join(INTEGRATIONS_DIR, 'copilot', 'copilot-instructions.md'),
  buildCopilotInstructions(agentsMdContent)
);
plannedFiles.set(
  path.join(INTEGRATIONS_DIR, 'windsurf', '.windsurfrules'),
  buildWindsurfRules(agentsMdContent)
);
plannedFiles.set(path.join(INTEGRATIONS_DIR, 'catalog.json'), buildCatalogJson());

for (const skill of skills) {
  plannedFiles.set(
    path.join(INTEGRATIONS_DIR, 'cursor', 'rules', `skill-pro-${skill.name}.mdc`),
    buildCursorRule(skill)
  );
  plannedFiles.set(
    path.join(
      INTEGRATIONS_DIR,
      'copilot',
      'instructions',
      `skill-pro-${skill.name}.instructions.md`
    ),
    buildCopilotScopedInstruction(skill)
  );
}

plannedFiles.set(
  path.join(INTEGRATIONS_DIR, 'README.md'),
  `# Multi-Agent Integrations (Generated)

> Auto-generated from \`skills/\` via \`npm run export\`.

Copy or install these bundles into any target repository:

\`\`\`bash
# Install Cursor rules (.cursor/rules/skill-pro-*.mdc) into your app:
node scripts/export-agents.mjs --install cursor --dest /path/to/your-app

# Install GitHub Copilot instructions (.github/copilot-instructions.md + scoped instructions):
node scripts/export-agents.mjs --install copilot --dest /path/to/your-app

# Install Windsurf rules (.windsurfrules):
node scripts/export-agents.mjs --install windsurf --dest /path/to/your-app

# Install universal AGENTS.md:
node scripts/export-agents.mjs --install agents --dest /path/to/your-app
\`\`\`
`
);

if (installAgent && installDest) {
  const destRoot = path.resolve(installDest);
  fs.mkdirSync(destRoot, { recursive: true });
  let installedCount = 0;

  if (installAgent === 'cursor') {
    const targetDir = path.join(destRoot, '.cursor', 'rules');
    fs.mkdirSync(targetDir, { recursive: true });
    for (const skill of skills) {
      fs.writeFileSync(
        path.join(targetDir, `skill-pro-${skill.name}.mdc`),
        buildCursorRule(skill)
      );
      installedCount++;
    }
  } else if (installAgent === 'copilot') {
    const ghDir = path.join(destRoot, '.github');
    const instrDir = path.join(ghDir, 'instructions');
    fs.mkdirSync(instrDir, { recursive: true });
    fs.writeFileSync(
      path.join(ghDir, 'copilot-instructions.md'),
      buildCopilotInstructions(agentsMdContent)
    );
    installedCount++;
    for (const skill of skills) {
      fs.writeFileSync(
        path.join(instrDir, `skill-pro-${skill.name}.instructions.md`),
        buildCopilotScopedInstruction(skill)
      );
      installedCount++;
    }
  } else if (installAgent === 'windsurf') {
    fs.writeFileSync(
      path.join(destRoot, '.windsurfrules'),
      buildWindsurfRules(agentsMdContent)
    );
    installedCount++;
  } else if (installAgent === 'agents') {
    fs.writeFileSync(path.join(destRoot, 'AGENTS.md'), agentsMdContent);
    installedCount++;
  } else {
    console.error(
      `Unknown --install target "${installAgent}". Expected: cursor | copilot | windsurf | agents`
    );
    process.exit(1);
  }

  console.log(`✓ Installed ${installedCount} Skill-pro ${installAgent} file(s) into ${destRoot}`);
  process.exit(0);
}

if (checkOnly) {
  const stale = [];
  for (const [filePath, expected] of plannedFiles.entries()) {
    if (!fs.existsSync(filePath)) {
      stale.push(`Missing generated file: ${path.relative(ROOT, filePath)}`);
      continue;
    }
    const actual = fs.readFileSync(filePath, 'utf8');
    if (actual !== expected) {
      stale.push(`Outdated generated file: ${path.relative(ROOT, filePath)}`);
    }
  }
  if (stale.length > 0) {
    console.error(`Multi-agent export check FAILED (${stale.length} issue(s)). Run "npm run export":`);
    for (const s of stale) console.error(`  ✗ ${s}`);
    process.exit(1);
  }
  console.log(`✓ Multi-agent exports verified (${plannedFiles.size} files up to date).`);
  process.exit(0);
}

for (const [filePath, content] of plannedFiles.entries()) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

console.log(
  `✓ Exported ${skills.length} skills into ${plannedFiles.size} multi-agent files (AGENTS.md, Cursor, Copilot, Windsurf, catalog.json).`
);
