import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { notificationApi } from '../services/api';

const ICONS = {
  GAME_RESULT: '🏆',
  DEPOSIT: '➕',
  WITHDRAWAL: '↑',
  ANNOUNCEMENT: '📣',
  REFERRAL: '🎁',
};

export default function Notifications() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    notificationApi.list(1).then(({ data }) => setItems(data.items)).catch(() => setItems([]));
  }, []);

  const handleOpen = async (n) => {
    if (!n.read_at) {
      await notificationApi.markRead(n.id).catch(() => {});
      setItems((prev) => prev.map((i) => (i.id === n.id ? { ...i, read_at: new Date().toISOString() } : i)));
    }
  };

  return (
    <div>
      <Header title="Notifications" showBack right={<span />} />
      <div style={{ padding: '0 20px 20px' }}>
        {!items && <div style={{ padding: 40 }}><LoadingSpinner /></div>}

        {items?.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-faint)', padding: 30 }}>
            No notifications yet.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items?.map((n) => (
            <Card key={n.id} onClick={() => handleOpen(n)} accent={!n.read_at}>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 18 }}>{ICONS[n.type] || '🔔'}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{n.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{n.body}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 4 }}>
                    {new Date(n.created_at || n.createdAt).toLocaleString()}
                  </div>
                </div>
                {!n.read_at && (
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)', marginTop: 4 }} />
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
