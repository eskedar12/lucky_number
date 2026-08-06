import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { userApi } from '../services/api';

export default function AccountSettings() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    userApi.getProfile().then(({ data }) => setUser(data)).catch(() => setUser({}));
  }, []);

  if (!user) {
    return (
      <div>
        <Header title="Account Settings" showBack right={<span />} />
        <div style={{ padding: 60 }}><LoadingSpinner /></div>
      </div>
    );
  }

  const rows = [
    { label: 'First name', value: user.firstName || '—' },
    { label: 'Username', value: user.username ? `@${user.username}` : '—' },
    { label: 'Language', value: user.language?.toUpperCase() || 'EN' },
    { label: 'Account ID', value: user.id },
  ];

  return (
    <div>
      <Header title="Account Settings" showBack right={<span />} />
      <div style={{ padding: '0 20px 20px' }}>
        <Card>
          {rows.map((r, i) => (
            <div
              key={r.label}
              style={{
                display: 'flex', justifyContent: 'space-between', padding: '12px 0',
                borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>{r.label}</span>
              <span style={{ fontSize: 14, fontWeight: 600, wordBreak: 'break-all', textAlign: 'right', maxWidth: '60%' }}>
                {r.value}
              </span>
            </div>
          ))}
        </Card>
        <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 12, textAlign: 'center' }}>
          Your name and username are managed by Telegram — update them in Telegram's own settings.
        </div>
      </div>
    </div>
  );
}
