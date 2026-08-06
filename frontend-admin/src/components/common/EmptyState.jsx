import React from 'react';

export default function EmptyState({ title, description, action }) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '56px 20px',
        color: 'var(--text-muted)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text)', marginBottom: 6 }}>
        {title}
      </div>
      {description && <div style={{ fontSize: 14, marginBottom: 18 }}>{description}</div>}
      {action}
    </div>
  );
}
