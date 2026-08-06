import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 14 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 48, color: 'var(--gold)' }}>404</div>
      <div style={{ color: 'var(--text-muted)' }}>This page doesn&apos;t exist.</div>
      <Link to="/dashboard">
        <Button variant="gold">Back to dashboard</Button>
      </Link>
    </div>
  );
}
