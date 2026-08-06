import React from 'react';

export default function Input({ label, error, style, textarea, ...props }) {
  const sharedStyles = {
    width: '100%',
    background: 'var(--bg-elevated)',
    border: `1px solid ${error ? 'var(--danger)' : 'var(--border-strong)'}`,
    borderRadius: 'var(--radius-sm)',
    padding: '10px 12px',
    color: 'var(--text)',
    fontSize: 14,
    fontFamily: 'var(--font-body)',
    outline: 'none',
    ...style,
  };

  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
      {label && (
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>{label}</span>
      )}
      {textarea ? (
        <textarea {...props} style={{ ...sharedStyles, minHeight: 140, resize: 'vertical' }} />
      ) : (
        <input {...props} style={sharedStyles} />
      )}
      {error && <span style={{ fontSize: 12, color: 'var(--danger)' }}>{error}</span>}
    </label>
  );
}
