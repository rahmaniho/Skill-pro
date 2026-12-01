import React, { useState, useMemo } from 'react';

export function VocabularyView({ catalog, t }) {
  const [query, setQuery] = useState('');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.vocabulary;
    return catalog.vocabulary.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [catalog.vocabulary, query]);

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <section className="surface-card">
        <div className="lab-header">
          <div>
            <h2>Animation Vocabulary ({filteredTerms.length})</h2>
            <p dir="ltr" style={{ textAlign: 'start' }}>
              Reverse-lookup motion glossary from <code>/animation-vocabulary</code> — describe how an effect feels to find the exact prompt term.
            </p>
          </div>
          <span className="skill-tag">/animation-vocabulary</span>
        </div>

        <input
          type="search"
          className="input-control"
          placeholder={t.searchVocab}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ marginBottom: 14 }}
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: 10,
          }}
          dir="ltr"
        >
          {filteredTerms.map((v) => (
            <div
              key={v.term}
              style={{
                padding: '11px 13px',
                borderRadius: 10,
                background: 'var(--bg-recessed)',
                border: '1px solid var(--border-subtle)',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                <strong style={{ fontSize: 13.5 }}>{v.term}</strong>
                <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{v.category}</span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--fg-secondary)' }}>{v.definition}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card">
        <h2 style={{ marginTop: 0, fontSize: 17 }}>{t.uiCheatsheetTitle}</h2>
        <div className="md-table-wrap" dir="ltr">
          <table className="md-table">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Solution</th>
              </tr>
            </thead>
            <tbody>
              {catalog.uiCheatsheet.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.Problem}</td>
                  <td><code>{row.Solution.replace(/`/g, '')}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="surface-card">
        <h2 style={{ marginTop: 0, fontSize: 17 }}>{t.perfCheatsheetTitle}</h2>
        <div className="md-table-wrap" dir="ltr">
          <table className="md-table">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Solution</th>
              </tr>
            </thead>
            <tbody>
              {catalog.perfCheatsheet.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.Problem}</td>
                  <td><code>{row.Solution.replace(/`/g, '')}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
