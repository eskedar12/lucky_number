import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { userApi } from '../services/api';

export default function History() {
  const [items, setItems] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    userApi.getHistory(1).then(({ data }) => setItems(data.items));
  }, []);

  return (
    <div>
      <Header title="History" right={<span />} />

      <div style={{ padding: '0 20px 20px' }}>
        {!items && <div style={{ padding: 40 }}><LoadingSpinner /></div>}

        {items?.length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-faint)', padding: 30 }}>
            You haven't played any rounds yet.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items?.map((round) => (
            <Card key={round.gameId} onClick={() => navigate(`/games/${round.gameId}/result`)}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>#{round.roomCode}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>
                    {new Date(round.completedAt).toLocaleString()} · Your #{round.yourNumber}
                  </div>
                </div>
                <div
                  className="tabular"
                  style={{
                    fontWeight: 700,
                    color: round.isWinner ? 'var(--success)' : 'var(--text-faint)',
                  }}
                >
                  {round.isWinner ? `+${Number(round.payoutAmount).toFixed(2)}` : '—'}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
