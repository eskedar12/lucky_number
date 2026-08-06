import React from 'react';
import Card from '../common/Card';

export default function StatCard({ label, value, tone = 'gold', hint }) {
  const textClass = tone === 'gold' ? 'gold-text' : '';
  const color = tone === 'violet' ? 'var(--violet-light)' : tone === 'success' ? 'var(--success)' : undefined;

  return (
    <Card style={{ padding: 22 }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.6 }}>
        {label}
      </div>
      <div
        className={`tabular ${textClass}`}
        style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, marginTop: 10, color }}
      >
        {value}
      </div>
      {hint && <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 6 }}>{hint}</div>}
    </Card>
  );
}
