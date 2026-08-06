import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import BalanceCard from '../components/wallet/BalanceCard';
import TransactionItem from '../components/wallet/TransactionItem';
import { fetchBalance, fetchTransactions } from '../store/slices/walletSlice';

export default function Wallet() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { balance, transactions } = useSelector((s) => s.wallet);

  useEffect(() => {
    dispatch(fetchBalance());
    dispatch(fetchTransactions(1));
  }, [dispatch]);

  return (
    <div>
      <Header title="Wallet" right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        <BalanceCard
          balance={balance}
          onDeposit={() => navigate('/wallet/deposit')}
          onWithdraw={() => navigate('/wallet/withdraw')}
          onHistory={() => navigate('/wallet/transactions')}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '20px 0 6px' }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Recent Transactions</span>
          <button onClick={() => navigate('/wallet/transactions')} style={{ fontSize: 13, color: 'var(--gold-light)' }}>
            View All
          </button>
        </div>

        <div>
          {transactions.slice(0, 6).map((tx) => (
            <TransactionItem key={tx.id} {...tx} />
          ))}
          {transactions.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-faint)', padding: 30 }}>
              No transactions yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
