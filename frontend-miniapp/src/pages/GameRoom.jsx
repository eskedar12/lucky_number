import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import NumberGrid from '../components/game/NumberGrid';
import DrawWheel from '../components/game/DrawWheel';
import Button from '../components/common/Button';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useSocket } from '../hooks/useSocket';
import {
  fetchGame, selectCard, clearActive,
  countdownUpdated, cardSelected, playerJoined,
  roomStatusChanged, winnerSelected,
} from '../store/slices/gameSlice';

function formatTime(seconds) {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}m ${r}s` : `${r} seconds`;
}

export default function GameRoom() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const game = useSelector((s) => s.game.active);
  const [showRules, setShowRules] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dispatch(fetchGame(id));
    return () => dispatch(clearActive());
  }, [id, dispatch]);

  useSocket(id, {
    COUNTDOWN_UPDATED: (p) => dispatch(countdownUpdated(p)),
    CARD_SELECTED: (p) => dispatch(cardSelected(p)),
    PLAYER_JOINED: (p) => dispatch(playerJoined(p)),
    GAME_STARTED: () => dispatch(roomStatusChanged('RUNNING')),
    SHUFFLE_STARTED: () => dispatch(roomStatusChanged('SHUFFLING')),
    WINNER_SELECTED: (p) => {
      dispatch(winnerSelected(p));
      navigate(`/games/${id}/result`);
    },
  });

  if (!game) {
    return (
      <div style={{ padding: 60 }}>
        <LoadingSpinner />
      </div>
    );
  }

  const isShuffling = game.status === 'SHUFFLING';
  const yourNumbers = game.yourNumbers || [];
  const totalSpent = yourNumbers.length * Number(game.entryFee || 0);

  const handleSelect = (number) => {
    setError('');
    dispatch(selectCard({ id, number }))
      .unwrap()
      .catch((err) => setError(err.message || 'Could not select that number'));
  };

  return (
    <div style={{ paddingBottom: 130 }}>
      {/* Stat header — back, room code, live countdown/prize/availability */}
      <div style={{ padding: '16px 20px 14px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <button onClick={() => navigate(-1)} style={{ fontSize: 18, color: 'var(--text)' }}>←</button>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600 }}>
            🎯 Game #{game.roomCode || game.id}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }}>
          <div style={{ color: isShuffling ? 'var(--violet-light)' : 'var(--text-muted)' }}>
            ⏱️ {isShuffling ? `Drawing in ${formatTime(game.timeLeft)}` : `${formatTime(game.timeLeft)} remaining`}
          </div>
          <div className="tabular" style={{ color: 'var(--gold-light)', fontWeight: 600 }}>
            💰 Prize Pool: {Number(game.prizePool).toLocaleString()} ETB
          </div>
          <div className="tabular" style={{ color: 'var(--text-muted)' }}>
            🎴 Available: {game.availableCardCount}/{game.totalCardCount} cards
          </div>
        </div>
      </div>

      <div style={{ padding: '18px 20px' }}>
        {isShuffling ? (
          <DrawWheel secondsLeft={game.timeLeft} />
        ) : (
          <>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10, textAlign: 'center' }}>
              Choose your numbers — you can pick more than one
            </div>
            <NumberGrid
              cards={game.cards}
              yourNumbers={yourNumbers}
              disabled={game.status !== 'RUNNING'}
              onSelect={handleSelect}
            />
            {error && (
              <div style={{ color: 'var(--danger)', fontSize: 13, textAlign: 'center', marginTop: 12 }}>
                {error}
              </div>
            )}
          </>
        )}
      </div>

      {/* Sticky footer — your held numbers, spend summary, and room actions */}
      <div
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 480,
          background: 'rgba(19, 17, 9, 0.96)',
          backdropFilter: 'blur(14px)',
          borderTop: '1px solid var(--border)',
          padding: '14px 20px calc(14px + var(--safe-bottom))',
          zIndex: 20,
        }}
      >
        <div style={{ fontSize: 13, marginBottom: 4 }}>
          <span style={{ color: 'var(--text-muted)' }}>Your Cards: </span>
          <span className="tabular gold-text" style={{ fontWeight: 700 }}>
            {yourNumbers.length > 0 ? yourNumbers.join(', ') : 'None yet'}
          </span>
        </div>
        <div className="tabular" style={{ fontSize: 12, color: 'var(--text-faint)', marginBottom: 12 }}>
          Entry Fee: {Number(game.entryFee).toFixed(2)} ETB each · Total Spent: {totalSpent.toFixed(2)} ETB
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="outline" onClick={() => navigate('/')} style={{ flex: 1 }}>
            Leave Game
          </Button>
          <Button variant="ghost" onClick={() => setShowRules(true)} style={{ flex: 1 }}>
            View Rules
          </Button>
        </div>
      </div>

      {showRules && <RulesModal onClose={() => setShowRules(false)} game={game} />}
    </div>
  );
}

function RulesModal({ onClose, game }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center', zIndex: 30,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 480, background: 'var(--surface)',
          borderTopLeftRadius: 20, borderTopRightRadius: 20,
          padding: '20px 20px calc(24px + var(--safe-bottom))',
          border: '1px solid var(--border)', borderBottom: 'none',
        }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          How It Works
        </div>
        <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>
          <li>Pick any number of cards — each one costs {Number(game.entryFee).toFixed(2)} ETB.</li>
          <li>More cards on different numbers means better odds, not a bigger prize share per win.</li>
          <li>When the countdown ends, selection locks and the draw happens live.</li>
          <li>Every card matching the drawn number splits the winner pool equally.</li>
          <li>The draw is provably fair — the server's seed is published before the round and revealed after, so anyone can verify the result.</li>
        </ul>
        <div style={{ marginTop: 18 }}>
          <Button variant="gold" onClick={onClose}>Got it</Button>
        </div>
      </div>
    </div>
  );
}