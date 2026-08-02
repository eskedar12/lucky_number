import React from 'react';

export default function Card({ children, style, accent = false, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: 'linear-gradient(180deg, var(--surface-alt) 0%, var(--surface) 100%)',
        border: `1px solid ${accent ? 'var(--gold-dark)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: 18,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
