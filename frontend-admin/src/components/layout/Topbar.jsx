import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import { initials } from '../../utils/format';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/games': 'Games',
  '/users': 'Users',
  '/announcements': 'Announcements',
  '/reports': 'Reports',
};

export default function Topbar({ onMenuClick, pathname }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const admin = useSelector((s) => s.auth.admin);
  const [menuOpen, setMenuOpen] = useState(false);

  const title = pageTitles[pathname] || 'Admin';

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 28px',
        background: 'rgba(10, 9, 8, 0.85)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onMenuClick}
          aria-label="Toggle navigation"
          className="lns-menu-btn"
          style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--surface-alt)' }}
        >
          ☰
        </button>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, margin: 0 }}>
          {title}
        </h1>
      </div>

      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          style={{ display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <span
            style={{
              width: 34, height: 34, borderRadius: '50%', background: 'var(--gradient-violet)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, color: '#F5F1E6',
            }}
          >
            {initials(admin?.fullName || 'Admin')}
          </span>
          <span style={{ textAlign: 'left' }} className="lns-name">
            <div style={{ fontSize: 13, fontWeight: 600 }}>{admin?.fullName}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
              {admin?.role?.replace('_', ' ').toLowerCase()}
            </div>
          </span>
        </button>

        {menuOpen && (
          <div
            onMouseLeave={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              right: 0,
              top: 44,
              width: 200,
              background: 'var(--surface-alt)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: 8,
              boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{ padding: '8px 10px', fontSize: 13, fontWeight: 600 }}>{admin?.fullName}</div>
            <div style={{ padding: '0 10px 8px', fontSize: 12, color: 'var(--text-muted)' }}>{admin?.email}</div>
            <button
              onClick={() => { dispatch(logout()); navigate('/login'); }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '9px 10px',
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--danger)',
                background: 'var(--danger-soft)',
              }}
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
