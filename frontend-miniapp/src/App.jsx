import React, { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import Games from './pages/Games';
import GameRoom from './pages/GameRoom';
import GameResult from './pages/GameResult';
import Wallet from './pages/Wallet';
import WalletTransactions from './pages/WalletTransactions';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import History from './pages/History';
import Profile from './pages/Profile';
import AccountSettings from './pages/AccountSettings';
import Notifications from './pages/Notifications';
import Language from './pages/Language';
import Support from './pages/Support';
import About from './pages/About';
import LoadingSpinner from './components/common/LoadingSpinner';
import { useTelegram } from './hooks/useTelegram';
import { loginWithTelegram, devLogin } from './store/slices/authSlice';

// The live game room (not its result page) has its own sticky action footer
// (Leave Game / View Rules), so the global tab bar would stack awkwardly
// underneath it — hide it just for that one route.
const HIDE_NAV_PATTERN = /^\/games\/[^/]+$/;

export default function App() {
  const dispatch = useDispatch();
  const { initData } = useTelegram();
  const authStatus = useSelector((s) => s.auth.status);
  const authError = useSelector((s) => s.auth.error);
  const location = useLocation();
  const hideNav = HIDE_NAV_PATTERN.test(location.pathname);

  useEffect(() => {
    if (authStatus !== 'idle') return;

    if (initData) {
      dispatch(loginWithTelegram(initData));
    } else if (import.meta.env.DEV) {
      // Outside the real Telegram client (e.g. testing in a plain browser via
      // `npm run dev`) there's no initData to verify, so fall back to the
      // backend's dev-only test login. Blocked automatically in production.
      dispatch(devLogin());
    }
  }, [initData, dispatch, authStatus]);

  // Every page fetches data on mount, which needs the JWT already in
  // localStorage — so hold off rendering any of them until login resolves
  // one way or another, instead of letting the first fetch race it and 401.
  if (authStatus === 'idle' || authStatus === 'loading') {
    return (
      <div className="app-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <LoadingSpinner size={40} />
      </div>
    );
  }

  if (authStatus === 'failed') {
    return (
      <div className="app-shell" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: 24, textAlign: 'center' }}>
        <div style={{ marginBottom: 20, fontSize: 18, fontWeight: 700 }}>Authentication failed</div>
        <div style={{ marginBottom: 24, color: 'var(--text-faint)', maxWidth: 360 }}>
          {authError || 'Unable to authenticate your session. Please retry or open the app through Telegram.'}
        </div>
        {import.meta.env.DEV ? (
          <button
            type="button"
            onClick={() => dispatch(devLogin())}
            style={{ padding: '10px 24px', borderRadius: 999, border: 'none', backgroundColor: 'var(--gold)', color: '#000', fontWeight: 700, cursor: 'pointer' }}
          >
            Retry dev login
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="app-shell" style={hideNav ? { paddingBottom: 0 } : undefined}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/games/:id" element={<GameRoom />} />
        <Route path="/games/:id/result" element={<GameResult />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/wallet/transactions" element={<WalletTransactions />} />
        <Route path="/wallet/deposit" element={<Deposit />} />
        <Route path="/wallet/withdraw" element={<Withdraw />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/account" element={<AccountSettings />} />
        <Route path="/profile/notifications" element={<Notifications />} />
        <Route path="/profile/language" element={<Language />} />
        <Route path="/profile/support" element={<Support />} />
        <Route path="/profile/about" element={<About />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  );
}
