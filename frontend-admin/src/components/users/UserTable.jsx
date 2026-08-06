import React from 'react';
import Table from '../common/Table';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { formatDate, initials } from '../../utils/format';

export default function UserTable({ users, onToggleStatus, onReview }) {
  const columns = [
    {
      key: 'user',
      header: 'Player',
      render: (u) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 32, height: 32, borderRadius: '50%', background: 'var(--gradient-violet)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 12, fontWeight: 700, color: '#F5F1E6', flexShrink: 0,
            }}
          >
            {initials(u.first_name || u.username || '?')}
          </span>
          <div>
            <div style={{ fontWeight: 600 }}>{u.first_name}{u.username ? ` · @${u.username}` : ''}</div>
            <div className="tabular" style={{ fontSize: 12, color: 'var(--text-faint)' }}>{u.telegram_id}</div>
          </div>
        </div>
      ),
    },
    { key: 'language', header: 'Language', render: (u) => (u.language || 'en').toUpperCase() },
    { key: 'verification_status', header: 'Verification', render: (u) => <Badge tone={u.verification_status}>{u.verification_status}</Badge> },
    { key: 'status', header: 'Status', render: (u) => <Badge tone={u.status}>{u.status}</Badge> },
    { key: 'created_at', header: 'Joined', render: (u) => formatDate(u.created_at) },
    {
      key: 'actions',
      header: '',
      align: 'right',
      render: (u) => (
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <Button variant="outline" size="sm" onClick={() => onReview?.(u)}>
            Review
          </Button>
          <Button
            variant={u.status === 'ACTIVE' ? 'danger' : 'gold'}
            size="sm"
            onClick={() => onToggleStatus(u)}
          >
            {u.status === 'ACTIVE' ? 'Suspend' : 'Reactivate'}
          </Button>
        </div>
      ),
    },
  ];

  return <Table columns={columns} rows={users} emptyLabel="No players match this search." />;
}
