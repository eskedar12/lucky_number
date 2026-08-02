import React from 'react';
import Card from '../common/Card';
import Button from '../common/Button';

export default function BalanceCard({ balance, onDeposit, onWithdraw, onHistory }) {
  return (
    <Card accent>
      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>TOTAL BALANCE</div>
      <div className="tabular gold-text" style={{ fontSize: 34, fontWeight: 700, margin: '6px 0 18px' }}>
        {Number(balance).toFixed(2)} ETB
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <Button variant="gold" onClick={onDeposit}>+ Deposit</Button>
        <Button variant="violet" onClick={onWithdraw}>↑ Withdraw</Button>
      </div>
      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <button onClick={onHistory} style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          View transaction history →
        </button>
      </div>
    </Card>
  );
}
