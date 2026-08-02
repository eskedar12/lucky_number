import React from 'react';

export default function LoadingSpinner({ size = 32 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: '3px solid var(--border)',
        borderTopColor: 'var(--gold)',
        animation: 'lns-spin 0.8s linear infinite',
        margin: '0 auto',
      }}
    >
      <style>{`@keyframes lns-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
