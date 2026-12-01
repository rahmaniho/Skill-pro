import React, { useState, useMemo } from 'react';

function SimpleMarkdown({ markdown }) {
  const blocks = useMemo(() => {
    const lines = markdown.split(/\r?\n/);
    const result = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Fenced code block
      if (line.startsWith('```')) {
        const lang = line.slice(3).trim();
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        result.push({ type: 'code', lang, text: codeLines.join('\n') });
        continue;
      }

      // Markdown table
      if (line.trim().startsWith('|') && lines[i + 1]?.trim().startsWith('|')) {
        const tableLines = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          tableLines.push(lines[i].trim());
          i++;
        }
        if (tableLines.length >= 2) {
          const parseRow = (r) =>
            r
              .split('|')
              .slice(1, -1)
              .map((c) => c.trim());
          const headers = parseRow(tableLines[0]);
          const rows = tableLines.slice(2).map(parseRow);
          result.push({ type: 'table', headers, rows });
          continue;
        }
      }

      if (line.startsWith('# ')) {
        result.push({ type: 'h1', text: line.slice(2) });
      } else if (line.startsWith('## ')) {
        result.push({ type: 'h2', text: line.slice(3) });
      } else if (line.startsWith('### ')) {
        result.push({ type: 'h3', text: line.slice(4) });
      } else if (line.startsWith('- ')) {
        const items = [];
        while (i < lines.length && lines[i].startsWith('- ')) {
          items.push(lines[i].slice(2));
          i++;
        }
        result.push({ type: 'ul', items });
        continue;
      } else if (line.trim().length > 0 && !line.startsWith('---')) {
        result.push({ type: 'p', text: line });
      }
      i++;
    }
    return result;
  }, [markdown]);

  const formatInline = (str) => {
    const parts = str.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={idx}>{part.slice(1, -1)}</code>;
      }
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} style={{ color: 'var(--fg-primary)' }}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="markdown-view" dir="ltr" style={{ textAlign: 'left' }}>
      {blocks.map((b, idx) => {
        if (b.type === 'h1') return <h2 key={idx} style={{ fontSize: 22, marginTop: 8 }}>{b.text}</h2>;
        if (b.type === 'h2') return <h3 key={idx} style={{ fontSize: 17 }}>{b.text}</h3>;
        if (b.type === 'h3') return <h4 key={idx} style={{ fontSize: 14.5, marginBottom: 6 }}>{b.text}</h4>;
        if (b.type === 'code') {
          return (
            <pre key={idx} className="code-box">
              <code>{b.text}</code>
            </pre>
          );
        }
        if (b.type === 'table') {
          return (
            <div key={idx} className="md-table-wrap">
              <table className="md-table">
                <thead>
                  <tr>
                    {b.headers.map((h, hi) => (
                      <th key={hi}>{formatInline(h)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((c, ci) => (
                        <td key={ci}>{formatInline(c)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.type === 'ul') {
          return (
            <ul key={idx} style={{ paddingLeft: 20, margin: '8px 0' }}>
              {b.items.map((it, ii) => (
                <li key={ii} style={{ marginBottom: 5 }}>
                  {formatInline(it)}
                </li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{formatInline(b.text)}</p>;
      })}
    </div>
  );
}

export function ExplorerView({ catalog, t }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedName, setSelectedName] = useState('rtl-and-i18n');
  const [copied, setCopied] = useState(false);

  const categories = useMemo(() => {
    return Array.from(new Set(catalog.skills.map((s) => s.category)));
  }, [catalog.skills]);

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.skills.filter((s) => {
      if (filter === 'new' && !s.isNewInSkillPro) return false;
      if (filter !== 'all' && filter !== 'new' && s.category !== filter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [catalog.skills, query, filter]);

  const activeSkill =
    catalog.skills.find((s) => s.name === selectedName) || filteredSkills[0] || catalog.skills[0];

  const copyInstall = (cmd) => {
    navigator.clipboard?.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const singleInstallCmd = `npx skills@latest add rahmaniho/Skill-pro --skill ${activeSkill.name}`;

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          type="button"
          className="pill-tab"
          data-active={filter === 'all'}
          onClick={() => setFilter('all')}
          style={{ border: '1px solid var(--border-subtle)' }}
        >
          {t.allFilter} ({catalog.skills.length})
        </button>
        <button
          type="button"
          className="pill-tab"
          data-active={filter === 'new'}
          onClick={() => setFilter('new')}
          style={{ border: '1px solid var(--border-subtle)' }}
        >
          {t.newOnlyFilter} (8)
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="pill-tab"
            data-active={filter === cat}
            onClick={() => setFilter(cat)}
            style={{ border: '1px solid var(--border-subtle)' }}
          >
            <bdi>{cat}</bdi>
          </button>
        ))}
      </div>

      <div className="explorer-layout">
        <aside className="surface-card" style={{ padding: 14, display: 'grid', gap: 12 }}>
          <input
            type="search"
            className="input-control"
            placeholder={t.searchSkills}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="skill-list">
            {filteredSkills.map((s) => (
              <button
                key={s.name}
                type="button"
                className="skill-row-card"
                data-selected={activeSkill?.name === s.name}
                onClick={() => setSelectedName(s.name)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, width: '100%' }}>
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }} dir="ltr">
                    /{s.name}
                  </strong>
                  {s.isNewInSkillPro && (
                    <span className="brand-badge" style={{ fontSize: 10, padding: '2px 6px' }}>
                      NEW
                    </span>
                  )}
                </div>
                <span style={{ fontSize: 12, color: 'var(--fg-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }} dir="ltr">
                  {s.description}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {activeSkill && (
          <article className="surface-card" style={{ overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="skill-tag">skills/{activeSkill.name}/SKILL.md</span>
                  {activeSkill.isNewInSkillPro && <span className="brand-badge">Skill-pro Exclusive</span>}
                  <span style={{ fontSize: 12, color: 'var(--fg-muted)', fontVariantNumeric: 'tabular-nums' }} dir="ltr">
                    {activeSkill.lineCount} lines
                  </span>
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 13.5, color: 'var(--fg-secondary)', maxWidth: '68ch' }} dir="ltr">
                  {activeSkill.description}
                </p>
              </div>

              <button type="button" className="btn" onClick={() => copyInstall(singleInstallCmd)}>
                {copied ? t.copiedBtn : t.copyBtn}
              </button>
            </div>

            <div className="code-box" style={{ marginTop: 12, marginBottom: 18 }}>
              {singleInstallCmd}
            </div>

            <SimpleMarkdown markdown={activeSkill.markdown} />
          </article>
        )}
      </div>
    </div>
  );
}
