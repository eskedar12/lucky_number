import React from 'react';
import { NavLink } from 'react-router-dom';

const icons = {
  dashboard: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 13h6V4H4v9Zm0 7h6v-5H4v5Zm10 0h6V11h-6v9Zm0-16v5h6V4h-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  ),
  games: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
      <circle cx="16" cy="16" r="1.2" fill="currentColor" />
    </svg>
  ),
  users: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 20c0-3.3 2.6-5.5 5.5-5.5s5.5 2.2 5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16 8.5a3 3 0 1 1 3.6 2.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15 14.7c2.4.3 4.5 2.2 4.5 5.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  announcements: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 8h2l3-4v16l-3-4H5V8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 7.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 12h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 16.5h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  reports: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9 13h7M9 16.5h7M9 9.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { to: '/games', label: 'Games', icon: 'games' },
  { to: '/users', label: 'Users', icon: 'users' },
  { to: '/announcements', label: 'Announcements', icon: 'announcements' },
  { to: '/reports', label: 'Reports', icon: 'reports' },
];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      className="lns-sidebar"
      style={{
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        width: 248,
        background: 'var(--bg-elevated)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 20,
        transform: open ? 'translateX(0)' : undefined,
        transition: 'transform 0.2s ease',
      }}
    >
      <div style={{ padding: '22px 20px 18px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 30, height: 30, borderRadius: 8, background: 'var(--gradient-gold)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontWeight: 700, color: '#1A1408', fontSize: 15,
            }}
          >
            7
          </span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, lineHeight: 1.1 }}>
              Lucky Number
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-faint)', letterSpacing: 1, textTransform: 'uppercase' }}>
              Admin panel
            </div>
          </div>
        </div>
      </div>

      <nav style={{ padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              fontSize: 14,
              fontWeight: 600,
              color: isActive ? 'var(--gold-light)' : 'var(--text-muted)',
              background: isActive ? 'var(--gold-soft)' : 'transparent',
            })}
          >
            {icons[item.icon]}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: 16, borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-faint)' }}>
        Mager Software PLC
        <br />
        SRS v2.0 · Internal use
      </div>
    </aside>
  );
}
