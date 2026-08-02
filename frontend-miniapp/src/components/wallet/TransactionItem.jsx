import React from 'react';

const ICONS = {
  DEPOSIT: '➕',
  WITHDRAW: '↑',
  ENTRY_FEE: '🎮',
  WINNING: '🏆',
  BONUS: '🎁',
  REFUND: '↩️',
};

export default function TransactionItem({ type, amount, createdAt, status }) {
  const isPositive = ['DEPOSIT', 'WINNING', 'BONUS', 'REFUND'].includes(type);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 0',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 18 }}>{ICONS[type] || '•'}</span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>
            {type.replace('_', ' ').replace(/\w\S*/g, (t) => t[0] + t.slice(1).toLowerCase())}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>
            {new Date(createdAt).toLocaleString()}
            {status === 'PENDING' ? ' · Pending' : ''}
          </div>
        </div>
      </div>
      <div
        className="tabular"
        style={{ fontWeight: 700, color: isPositive ? 'var(--success)' : 'var(--danger)' }}
      >
        {isPositive ? '+' : '-'}{Math.abs(amount).toFixed(2)}
      </div>
    </div>
  );
}
