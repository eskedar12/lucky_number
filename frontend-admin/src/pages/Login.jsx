import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { login } from '../store/slices/authSlice';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, error } = useSelector((s) => s.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const expired = new URLSearchParams(location.search).get('expired') === '1';

  async function handleSubmit(e) {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      const dest = location.state?.from?.pathname || '/dashboard';
      navigate(dest, { replace: true });
    }
  }

  return (
    <div
      className="app-shell"
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
    >
      <Card style={{ width: '100%', maxWidth: 400, padding: 32 }} accent>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 26 }}>
          <span
            style={{
              width: 40, height: 40, borderRadius: 10, background: 'var(--gradient-gold)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontWeight: 700, color: '#1A1408', fontSize: 19,
            }}
          >
            7
          </span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18 }}>Lucky Number Shuffle</div>
            <div style={{ fontSize: 12, color: 'var(--text-faint)', letterSpacing: 0.6, textTransform: 'uppercase' }}>
              Staff sign in
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {expired && !error && (
            <div style={{ fontSize: 13, color: 'var(--gold-light)', background: 'var(--gold-soft)', padding: '9px 12px', borderRadius: 8 }}>
              Your session expired — please sign in again.
            </div>
          )}
          <Input
            label="Email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <div style={{ fontSize: 13, color: 'var(--danger)', background: 'var(--danger-soft)', padding: '9px 12px', borderRadius: 8 }}>
              {error}
            </div>
          )}

          <Button type="submit" variant="gold" loading={status === 'loading'} style={{ marginTop: 4 }}>
            Sign in
          </Button>
        </form>
      </Card>
    </div>
  );
}
