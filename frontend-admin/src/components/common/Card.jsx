import React from 'react';

export default function Card({ children, style, accent = false, onClick, as: As = 'div' }) {
  return (
    <As
      onClick={onClick}
      style={{
        background: 'linear-gradient(180deg, var(--surface-alt) 0%, var(--surface) 100%)',
        border: `1px solid ${accent ? 'var(--gold-dark)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: 20,
        ...style,
      }}
    >
      {children}
    </As>
  );
}
