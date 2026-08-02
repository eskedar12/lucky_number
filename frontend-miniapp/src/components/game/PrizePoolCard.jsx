import React from 'react';
import Card from '../common/Card';
import Countdown from '../common/Countdown';

export default function PrizePoolCard({ prizePool, timeLeft, playerCount, maxPlayers }) {
  return (
    <Card accent>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
            PRIZE POOL
          </div>
          <div className="tabular gold-text" style={{ fontSize: 24, fontWeight: 700 }}>
            {Number(prizePool).toLocaleString()} ETB
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>
            TIME LEFT
          </div>
          <Countdown seconds={timeLeft} size={22} />
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <div style={{
          height: 6, borderRadius: 4, background: 'var(--border)', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${Math.min(100, (playerCount / maxPlayers) * 100)}%`,
            background: 'var(--gradient-gold)',
          }} />
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
          {playerCount}/{maxPlayers} players
        </div>
      </div>
    </Card>
  );
}
