import React from 'react';

export default function WinnerBanner({ won, amount, winnerNumber }) {
  return (
    <div style={{ textAlign: 'center', padding: '30px 0 10px' }}>
      <div style={{ fontSize: 64 }}>{won ? '🏆' : '🎲'}</div>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 26,
          fontWeight: 700,
          marginTop: 8,
          color: won ? 'var(--gold-light)' : 'var(--text)',
        }}
      >
        {won ? 'Winner!' : 'Round complete'}
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
        Number drawn
      </div>
      <div className="tabular gold-text" style={{ fontSize: 40, fontWeight: 700 }}>
        {winnerNumber}
      </div>

      {won && (
        <div
          style={{
            marginTop: 18,
            background: 'var(--gold-soft)',
            border: '1px solid var(--gold-dark)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 20px',
            display: 'inline-block',
          }}
        >
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>You won</div>
          <div className="tabular" style={{ fontSize: 28, fontWeight: 700, color: 'var(--success)' }}>
            {Number(amount).toFixed(2)} ETB
          </div>
        </div>
      )}
    </div>
  );
}
