import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Countdown from '../components/common/Countdown';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { fetchGames } from '../store/slices/gameSlice';

export default function Games() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list: games, status } = useSelector((s) => s.game);

  useEffect(() => {
    dispatch(fetchGames());
    // Keep this in sync with rooms the admin creates/cancels elsewhere,
    // and with prize pool / player count changes — see Home.jsx for why
    // polling is needed here instead of a socket subscription.
    const interval = setInterval(() => dispatch(fetchGames()), 5000);
    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <div>
      <Header title="Active Games" right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        {status === 'loading' && <div style={{ padding: 40 }}><LoadingSpinner /></div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {games.map((g) => (
            <Card key={g.id} accent onClick={() => navigate(`/games/${g.id}`)}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>#{g.roomCode || g.id}</div>
                  <div className="tabular gold-text" style={{ fontSize: 20, fontWeight: 700 }}>
                    {Number(g.prizePool).toLocaleString()} ETB
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 4 }}>
                    {g.playerCount} Players · {g.status}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Time Left</div>
                  <Countdown seconds={g.timeLeft} size={18} />
                </div>
              </div>
            </Card>
          ))}

          {status !== 'loading' && games.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-faint)', padding: 30 }}>
              No active rooms right now — check back shortly.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
