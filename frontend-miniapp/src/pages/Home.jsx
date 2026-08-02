import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Countdown from '../components/common/Countdown';
import { fetchGames } from '../store/slices/gameSlice';
import { fetchBalance } from '../store/slices/walletSlice';
import { gameApi } from '../services/api';


export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const games = useSelector((s) => s.game.list);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    dispatch(fetchGames());
    dispatch(fetchBalance());
  }, [dispatch]);

  const handleCreateOrJoin = async () => {
    if (import.meta.env.DEV) {
      setCreating(true);
      try {
        const { data } = await gameApi.devQuickCreate();
        navigate(`/games/${data.id}`);
      } catch (err) {
        alert(err.message || 'Could not create a test room');
      } finally {
        setCreating(false);
      }
      return;
    }
    navigate('/games');
  };

  return (
    <div>
      <Header title={<span className="gold-text" style={{ fontFamily: 'var(--font-display)' }}>Lucky Number Shuffle</span>} />

      <div style={{ padding: '4px 20px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          Pick your number. Win the rewards.
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
        }}>
          <span style={{ fontSize: 14, fontWeight: 60, color: 'var(--text-muted)' }}>
            Active Games
          </span>
          <button onClick={() => navigate('/games')} style={{ fontSize: 13, color: 'var(--gold-light)' }}>
            See All
          </button>
        </div>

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
                    {g.playerCount} Players
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Time Left</div>
                  <Countdown seconds={g.timeLeft} size={18} />
                </div>
              </div>
            </Card>
          ))}

          {games.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-faint)', padding: 30 }}>
              No active rooms right now — check back shortly.
            </div>
          )}
        </div>

        <div style={{ marginTop: 20 }}>
          <Button variant="violet" onClick={handleCreateOrJoin} disabled={creating}>
            {creating ? 'Finding a room…' : '⚡ Join Game'}
          </Button>
        </div>
      </div>
    </div>
  );
}