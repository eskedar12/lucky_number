import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import GameRoom from './pages/GameRoom';
import GameResult from './pages/GameResult';
import Wallet from './pages/Wallet';
import Deposit from './pages/Deposit';
import Withdraw from './pages/Withdraw';
import History from './pages/History';
import Profile from './pages/Profile';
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
  const location = useLocation();
  const hideNav = HIDE_NAV_PATTERN.test(location.pathname);

  useEffect(() => {
    if (initData) {
      dispatch(loginWithTelegram(initData));
    } else if (import.meta.env.DEV) {
      // Outside the real Telegram client (e.g. testing in a plain browser via
      // `npm run dev`) there's no initData to verify, so fall back to the
      // backend's dev-only test login. Blocked automatically in production.
      dispatch(devLogin());
    }
  }, [initData, dispatch]);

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

  return (
    <div className="app-shell" style={hideNav ? { paddingBottom: 0 } : undefined}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Home />} />
        <Route path="/games/:id" element={<GameRoom />} />
        <Route path="/games/:id/result" element={<GameResult />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/wallet/deposit" element={<Deposit />} />
        <Route path="/wallet/withdraw" element={<Withdraw />} />
        <Route path="/history" element={<History />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  );
}