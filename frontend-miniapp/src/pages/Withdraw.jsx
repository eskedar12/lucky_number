import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { walletApi } from '../services/api';
import { fetchBalance, fetchTransactions } from '../store/slices/walletSlice';

export default function Withdraw() {
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const balance = useSelector((s) => s.wallet.balance);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async () => {
    const value = Number(amount);
    if (!value || value <= 0) {
      setError('Enter a valid amount');
      return;
    }
    if (value > Number(balance)) {
      setError('Amount exceeds your available balance');
      return;
    }
    setStatus('submitting');
    setError('');
    try {
      await walletApi.withdraw(value);
      setStatus('done');
      dispatch(fetchBalance());
      dispatch(fetchTransactions(1));
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Withdrawal request failed');
    }
  };

  return (
    <div>
      <Header title="Withdraw" showBack right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        <Card>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
            AVAILABLE BALANCE
          </div>
          <div className="tabular gold-text" style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
            {Number(balance).toFixed(2)} ETB
          </div>

          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
            AMOUNT TO WITHDRAW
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
              marginBottom: 16,
            }}
          />

          {error && (
            <div style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 10 }}>{error}</div>
          )}

          {status === 'done' ? (
            <>
              <div style={{ color: 'var(--success)', fontSize: 14, marginBottom: 12 }}>
                Withdrawal requested — funds are held pending processing.
              </div>
              <Button variant="violet" onClick={() => navigate('/wallet')}>Back to Wallet</Button>
            </>
          ) : (
            <Button variant="violet" onClick={submit} disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Processing…' : 'Withdraw'}
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
}
