import React, { useEffect, useState, useCallback } from 'react';
import { adminReportApi } from '../services/api';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ReportFilters from '../components/reports/ReportFilters';
import TransactionTable from '../components/reports/TransactionTable';
import { formatCurrency } from '../utils/format';

function toCsv(transactions) {
  const header = ['Player', 'Type', 'Amount', 'Status', 'Reference', 'Date'];
  const rows = transactions.map((t) => [
    t.User ? `${t.User.first_name}${t.User.username ? ` (@${t.User.username})` : ''}` : '',
    t.type,
    t.amount,
    t.status,
    t.reference || '',
    t.created_at,
  ]);
  return [header, ...rows]
    .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
}

export default function Reports() {
  const [filters, setFilters] = useState({ type: '', from: '', to: '' });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await adminReportApi.transactions({
        type: filters.type || undefined,
        from: filters.from || undefined,
        to: filters.to || undefined,
      });
      setTransactions(data);
    } catch (err) {
      setError(err.message || 'Could not load transactions.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  function handleExport() {
    const csv = toCsv(transactions);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lns-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const totalIn = transactions
    .filter((t) => ['DEPOSIT', 'WINNING', 'BONUS', 'REFUND'].includes(t.type) && t.status === 'COMPLETED')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const totalOut = transactions
    .filter((t) => ['WITHDRAW', 'ENTRY_FEE'].includes(t.type) && t.status === 'COMPLETED')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <ReportFilters filters={filters} onChange={setFilters} onExportCsv={handleExport} />

      {error && (
        <div style={{ background: 'var(--danger-soft)', color: 'var(--danger)', padding: '10px 14px', borderRadius: 10, fontSize: 13 }}>
          {error}
        </div>
      )}

      {!loading && !error && (
        <div style={{ display: 'flex', gap: 24, fontSize: 13, color: 'var(--text-muted)' }}>
          <span>{transactions.length.toLocaleString()} transactions</span>
          <span>Credited: <strong style={{ color: 'var(--success)' }}>{formatCurrency(totalIn)}</strong></span>
          <span>Collected: <strong style={{ color: 'var(--gold-light)' }}>{formatCurrency(totalOut)}</strong></span>
        </div>
      )}

      <Card style={{ padding: 0 }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 50 }}>
            <LoadingSpinner size={28} />
          </div>
        ) : (
          <div style={{ padding: 8 }}>
            <TransactionTable transactions={transactions} />
          </div>
        )}
      </Card>
    </div>
  );
}
