import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { logout } from '../store/slices/authSlice';
import { userApi } from '../services/api';

const settingsItems = [
  { icon: '⚙️', label: 'Account Settings' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '🌐', label: 'Language' },
  { icon: '💬', label: 'Support' },
  { icon: 'ℹ️', label: 'About' },
];

export default function Profile() {
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);

  useEffect(() => {
    userApi.getProfile().then(({ data }) => setUser(data)).catch(() => setUser({}));
  }, []);

  if (!user) {
    return (
      <div>
        <Header title="Profile" right={<span />} />
        <div style={{ padding: 60 }}><LoadingSpinner /></div>
      </div>
    );
  }

  return (
    <div>
      <Header title="Profile" right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <img
            src={user?.photoUrl || 'https://via.placeholder.com/80'}
            alt=""
            style={{
              width: 80, height: 80, borderRadius: '50%',
              border: '2px solid var(--gold)', objectFit: 'cover',
            }}
          />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginTop: 10 }}>
            {user?.firstName || 'Player'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-faint)' }}>
            @{user?.username || 'username'} · <span style={{ color: 'var(--success)' }}>Verified</span>
          </div>
        </div>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Games</div>
              <div className="tabular" style={{ fontSize: 18, fontWeight: 700 }}>{user?.gamesPlayed ?? '—'}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Win Rate</div>
              <div className="tabular" style={{ fontSize: 18, fontWeight: 700 }}>{user?.winRate ?? '—'}%</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Won</div>
              <div className="tabular gold-text" style={{ fontSize: 18, fontWeight: 700 }}>
                {user?.totalWon ?? '—'}
              </div>
            </div>
          </div>
        </Card>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {settingsItems.map((item) => (
            <button
              key={item.label}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: 'var(--surface)', padding: '14px 16px',
                borderBottom: '1px solid var(--border)', fontSize: 14,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span>{item.icon}</span>{item.label}
              </span>
              <span style={{ color: 'var(--text-faint)' }}>›</span>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <Button variant="outline" onClick={() => dispatch(logout())} style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}
