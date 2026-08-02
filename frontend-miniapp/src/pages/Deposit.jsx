import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { walletApi } from '../services/api';
import { fetchBalance, fetchTransactions } from '../store/slices/walletSlice';

const QUICK_AMOUNTS = [50, 100, 250, 500];

export default function Deposit() {
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async () => {
    const value = Number(amount);
    if (!value || value <= 0) {
      setError('Enter a valid amount');
      return;
    }
    setStatus('submitting');
    setError('');
    try {
      await walletApi.deposit(value);
      // Note: this creates a PENDING ledger entry — real balance only updates
      // once a payment provider confirms it server-side (see backend README).
      setStatus('done');
      dispatch(fetchBalance());
      dispatch(fetchTransactions(1));
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Deposit request failed');
    }
  };

  return (
    <div>
      <Header title="Deposit" showBack right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        <Card>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
            AMOUNT (ETB)
          </div>
          <input
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="tabular"
            style={{
              width: '100%',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              padding: '12px 14px',
              fontSize: 20,
              color: 'var(--text)',
              marginBottom: 12,
            }}
          />

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {QUICK_AMOUNTS.map((v) => (
              <button
                key={v}
                onClick={() => setAmount(String(v))}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 10,
                  fontSize: 13,
                  background: 'var(--surface-alt)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {v}
              </button>
            ))}
          </div>

          {error && (
            <div style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 10 }}>{error}</div>
          )}

          {status === 'done' ? (
            <>
              <div style={{ color: 'var(--success)', fontSize: 14, marginBottom: 12 }}>
                Deposit request submitted — it will reflect once confirmed.
              </div>
              <Button variant="violet" onClick={() => navigate('/wallet')}>Back to Wallet</Button>
            </>
          ) : (
            <Button variant="gold" onClick={submit} disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Processing…' : 'Deposit'}
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
}
