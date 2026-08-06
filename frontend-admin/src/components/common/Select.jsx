import React from 'react';

export default function Select({ label, children, style, ...props }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
      {label && (
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>{label}</span>
      )}
      <select
        {...props}
        style={{
          width: '100%',
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-strong)',
          borderRadius: 'var(--radius-sm)',
          padding: '10px 12px',
          color: 'var(--text)',
          fontSize: 14,
          fontFamily: 'var(--font-body)',
          outline: 'none',
          ...style,
        }}
      >
        {children}
      </select>
    </label>
  );
}
