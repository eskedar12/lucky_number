import React from 'react';

export default function LoadingSpinner({ size = 22, style }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: '2.5px solid var(--border-strong)',
        borderTopColor: 'var(--gold)',
        animation: 'lns-spin 0.7s linear infinite',
        ...style,
      }}
    >
      <style>{'@keyframes lns-spin { to { transform: rotate(360deg); } }'}</style>
    </div>
  );
}
