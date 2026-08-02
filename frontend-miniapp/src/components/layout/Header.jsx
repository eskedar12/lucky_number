import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Header({ title, showBack = false, right = null }) {
  const navigate = useNavigate();
  const balance = useSelector((s) => s.wallet.balance);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px 20px 10px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {showBack && (
          <button onClick={() => navigate(-1)} style={{ fontSize: 20, color: 'var(--text)' }}>
            ←
          </button>
        )}
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600 }}>
          {title}
        </span>
      </div>

      {right ?? (
        <div
          className="tabular"
          style={{
            background: 'var(--gold-soft)',
            border: '1px solid var(--gold-dark)',
            borderRadius: 20,
            padding: '6px 12px',
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--gold-light)',
          }}
        >
          🪙 {Number(balance).toFixed(2)} ETB
        </div>
      )}
    </div>
  );
}
