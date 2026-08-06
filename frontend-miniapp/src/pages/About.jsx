import React from 'react';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';

export default function About() {
  return (
    <div>
      <Header title="About" showBack right={<span />} />
      <div style={{ padding: '0 20px 20px' }}>
        <Card>
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }} className="gold-text">
              Lucky Number Shuffle
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 4 }}>Version 1.0.0</div>
          </div>
        </Card>

        <div style={{ marginTop: 16, fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7 }}>
          Pick a number, join the pool, and if the draw matches your card you split the prize with
          everyone else who picked the same number. Every draw is provably fair — the server commits
          to its random seed before the round opens and reveals it after, so results can be
          independently verified.
        </div>
      </div>
    </div>
  );
}
