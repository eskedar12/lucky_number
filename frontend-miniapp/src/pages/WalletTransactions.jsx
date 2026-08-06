import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import TransactionItem from '../components/wallet/TransactionItem';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import { walletApi } from '../services/api';

export default function WalletTransactions() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    walletApi.getTransactions(page).then(({ data }) => {
      setItems((prev) => (page === 1 ? data.items : [...prev, ...data.items]));
      setHasMore(data.items.length === data.pageSize);
      setLoading(false);
    });
  }, [page]);

  return (
    <div>
      <Header title="Transaction History" showBack right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        {items.map((tx) => (
          <TransactionItem key={tx.id} {...tx} />
        ))}

        {!loading && items.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-faint)', padding: 30 }}>
            No transactions yet.
          </div>
        )}

        {loading && <div style={{ padding: 30 }}><LoadingSpinner /></div>}

        {!loading && hasMore && items.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <Button variant="ghost" onClick={() => setPage((p) => p + 1)}>Load more</Button>
          </div>
        )}
      </div>
    </div>
  );
}
