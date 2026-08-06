import React from 'react';

const base = {
  padding: '10px 18px',
  borderRadius: 'var(--radius-sm)',
  fontFamily: 'var(--font-body)',
  fontWeight: 600,
  fontSize: 14,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'transform 0.12s ease, opacity 0.12s ease, background 0.15s ease',
  whiteSpace: 'nowrap',
};

const variants = {
  gold: { background: 'var(--gradient-gold)', color: '#1A1408' },
  violet: { background: 'var(--gradient-violet)', color: '#F5F1E6' },
  outline: { background: 'transparent', color: 'var(--text)', border: '1px solid var(--border-strong)' },
  ghost: { background: 'var(--surface-alt)', color: 'var(--text)' },
  danger: { background: 'var(--danger-soft)', color: 'var(--danger)', border: '1px solid rgba(232,93,93,0.3)' },
};

export default function Button({
  children,
  variant = 'gold',
  disabled = false,
  loading = false,
  onClick,
  style,
  type = 'button',
  size,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...base,
        ...variants[variant],
        ...(size === 'sm' ? { padding: '7px 12px', fontSize: 13 } : {}),
        opacity: disabled || loading ? 0.55 : 1,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        ...style,
      }}
      onPointerDown={(e) => { if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onPointerUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onPointerLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {loading ? 'Please wait…' : children}
    </button>
  );
}
