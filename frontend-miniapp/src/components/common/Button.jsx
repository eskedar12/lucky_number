import React from 'react';

const base = {
  width: '100%',
  padding: '15px 20px',
  borderRadius: 'var(--radius-md)',
  fontFamily: 'var(--font-body)',
  fontWeight: 600,
  fontSize: 15,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'transform 0.15s ease, opacity 0.15s ease',
};

const variants = {
  gold: {
    background: 'var(--gradient-gold)',
    color: '#1A1408',
  },
  violet: {
    background: 'var(--gradient-violet)',
    color: '#F5F1E6',
  },
  outline: {
    background: 'transparent',
    color: 'var(--gold-light)',
    border: '1px solid var(--border)',
  },
  ghost: {
    background: 'var(--surface-alt)',
    color: 'var(--text)',
  },
};

export default function Button({
  children,
  variant = 'gold',
  disabled = false,
  onClick,
  style,
  type = 'button',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...base,
        ...variants[variant],
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
      onPointerDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)'; }}
      onPointerUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onPointerLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      {children}
    </button>
  );
}
