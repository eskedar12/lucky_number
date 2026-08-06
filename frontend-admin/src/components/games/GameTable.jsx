import React from 'react';
import Table from '../common/Table';
import Button from '../common/Button';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/format';

export default function GameTable({ games, onCancel }) {
  const columns = [
    {
      key: 'name',
      header: 'Room',
      render: (g) => (
        <div>
          <div style={{ fontWeight: 600 }}>{g.name}</div>
          <div className="tabular" style={{ fontSize: 12, color: 'var(--text-faint)' }}>{g.room_code}</div>
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (g) => <StatusBadge status={g.status} /> },
    {
      key: 'range',
      header: 'Range',
      render: (g) => (
        <span className="tabular">
          {g.number_range_min}–{g.number_range_max} · ×{g.cards_per_number}
        </span>
      ),
    },
    { key: 'entry_fee', header: 'Entry fee', render: (g) => <span className="tabular">{formatCurrency(g.entry_fee)}</span> },
    { key: 'players', header: 'Players', align: 'right', render: (g) => <span className="tabular">{g.playerCount ?? 0}</span> },
    {
      key: 'prizePool',
      header: 'Prize pool',
      align: 'right',
      render: (g) => <span className="tabular" style={{ color: 'var(--gold-light)', fontWeight: 600 }}>{formatCurrency(g.prizePool)}</span>,
    },
    { key: 'start_time', header: 'Started', render: (g) => formatDateTime(g.start_time) },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (g) => (
        ['WAITING', 'RUNNING'].includes(g.status) ? (
          <Button variant="danger" size="sm" onClick={() => onCancel(g)}>Cancel</Button>
        ) : null
      ),
    },
  ];

  return <Table columns={columns} rows={games} emptyLabel="No game rooms yet. Create one to get started." />;
}
