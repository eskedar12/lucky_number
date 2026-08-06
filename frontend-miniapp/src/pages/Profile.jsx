import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { logout } from '../store/slices/authSlice';
import { userApi } from '../services/api';

const settingsItems = [
  { icon: '⚙️', label: 'Account Settings', path: '/profile/account' },
  { icon: '🔔', label: 'Notifications', path: '/profile/notifications' },
  { icon: '🌐', label: 'Language', path: '/profile/language' },
  { icon: '💬', label: 'Support', path: '/profile/support' },
  { icon: 'ℹ️', label: 'About', path: '/profile/about' },
];

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [copiedReferral, setCopiedReferral] = useState(false);

  useEffect(() => {
    userApi.getProfile().then(({ data }) => setUser(data)).catch(() => setUser({}));
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = '/';
  };

  const handleCopyReferral = async () => {
    if (!user?.referralCode) return;
    try {
      await navigator.clipboard.writeText(user.referralCode);
      setCopiedReferral(true);
      setTimeout(() => setCopiedReferral(false), 2200);
    } catch (err) {
      // ignore clipboard failures
    }
  };

  const verificationLabels = {
    UNVERIFIED: 'Not verified',
    PENDING: 'Verification pending',
    VERIFIED: 'Verified',
    REJECTED: 'Verification rejected',
  };

  const verificationColors = {
    UNVERIFIED: 'var(--text-muted)',
    PENDING: 'var(--warning)',
    VERIFIED: 'var(--success)',
    REJECTED: 'var(--danger)',
  };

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
            @{user?.username || 'username'} · <span style={{ color: verificationColors[user?.verificationStatus] || 'var(--text-muted)' }}>
              {verificationLabels[user?.verificationStatus] || 'Unknown status'}
            </span>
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
              onClick={() => navigate(item.path)}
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

        <div style={{ marginTop: 16, gap: 10, display: 'grid' }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Your referral code</div>
                <div style={{ marginTop: 6, fontSize: 16, fontWeight: 700, letterSpacing: 0.5 }}>{user?.referralCode || '—'}</div>
              </div>
              <Button variant="gold" onClick={handleCopyReferral}>
                {copiedReferral ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-faint)' }}>
              Share this code with friends to earn referral rewards when they join and play.
            </div>
          </Card>

          <Button variant="outline" onClick={handleLogout} style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}
