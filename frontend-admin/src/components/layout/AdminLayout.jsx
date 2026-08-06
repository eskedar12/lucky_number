import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      <div className="lns-content">
        <Topbar onMenuClick={() => setSidebarOpen((v) => !v)} pathname={pathname} />
        <main style={{ padding: '24px 28px 48px', maxWidth: 1280 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
