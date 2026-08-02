import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import WinnerBanner from '../components/game/WinnerBanner';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { gameApi } from '../services/api';

export default function GameResult() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    gameApi.getResult(id).then(({ data }) => setResult(data));
  }, [id]);

  if (!result) {
    return <div style={{ padding: 60 }}><LoadingSpinner /></div>;
  }

  return (
    <div>
      <Header title={`Game #${result.roomCode || id}`} />

      <div style={{ padding: '0 20px 20px' }}>
        <WinnerBanner
          won={result.won}
          amount={result.payoutAmount}
          winnerNumber={result.winnerNumber}
        />

        <div style={{ fontSize: 13, color: 'var(--text-muted)', margin: '18px 0 10px' }}>
          Top Players
        </div>
        <Card>
          {result.topPlayers.map((p, i) => (
            <div
              key={p.userId}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 0',
                borderBottom: i < result.topPlayers.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: 'var(--gold-light)', fontWeight: 700 }}>{i + 1}</span>
                <span>{p.isYou ? 'You' : p.username}</span>
              </div>
              <span className="tabular" style={{ color: 'var(--success)', fontWeight: 600 }}>
                {Number(p.payoutAmount).toFixed(2)} ETB
              </span>
            </div>
          ))}
        </Card>

        <div style={{ marginTop: 20 }}>
          <Button variant="violet" onClick={() => navigate('/')}>Back to Lobby</Button>
        </div>
      </div>
    </div>
  );
}
