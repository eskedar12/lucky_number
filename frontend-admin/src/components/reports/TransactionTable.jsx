import React from 'react';
import Table from '../common/Table';
import Badge from '../common/Badge';
import { formatCurrency, formatDateTime } from '../../utils/format';

const typeTone = {
  DEPOSIT: { fg: '#3ECF6B', bg: 'rgba(62, 207, 107, 0.14)' },
  WITHDRAW: { fg: '#E85D5D', bg: 'rgba(232, 93, 93, 0.14)' },
  ENTRY_FEE: { fg: '#B69CFB', bg: 'rgba(139, 92, 246, 0.14)' },
  WINNING: { fg: '#F0B429', bg: 'rgba(240, 180, 41, 0.14)' },
  BONUS: { fg: '#FFD874', bg: 'rgba(255, 216, 116, 0.14)' },
  REFUND: { fg: '#A69C87', bg: 'rgba(166, 156, 135, 0.12)' },
};

export default function TransactionTable({ transactions }) {
  const columns = [
    {
      key: 'user',
      header: 'Player',
      render: (t) => t.User ? `${t.User.first_name}${t.User.username ? ` · @${t.User.username}` : ''}` : '—',
    },
    {
      key: 'type',
      header: 'Type',
      render: (t) => {
        const tone = typeTone[t.type] || typeTone.REFUND;
        return (
          <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, color: tone.fg, background: tone.bg }}>
            {t.type.replace('_', ' ')}
          </span>
        );
      },
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (t) => (
        <span className="tabular" style={{ fontWeight: 600, color: ['WITHDRAW', 'ENTRY_FEE'].includes(t.type) ? 'var(--danger)' : 'var(--success)' }}>
          {['WITHDRAW', 'ENTRY_FEE'].includes(t.type) ? '−' : '+'}{formatCurrency(t.amount)}
        </span>
      ),
    },
    { key: 'status', header: 'Status', render: (t) => <Badge tone={t.status === 'COMPLETED' ? 'ACTIVE' : t.status === 'FAILED' ? 'SUSPENDED' : 'WAITING'}>{t.status}</Badge> },
    { key: 'reference', header: 'Reference', render: (t) => t.reference || '—' },
    { key: 'created_at', header: 'Date', render: (t) => formatDateTime(t.created_at) },
  ];

  return <Table columns={columns} rows={transactions} emptyLabel="No transactions in this range." />;
}
