import React from 'react';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';

export default function Support() {
  return (
    <div>
      <Header title="Support" showBack right={<span />} />
      <div style={{ padding: '0 20px 20px' }}>
        <Card>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>Need help?</div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
            For questions about deposits, withdrawals, or a game result, message our support team
            directly in Telegram and include your Account ID (found in Account Settings) so we can
            look up your session quickly.
          </div>
        </Card>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {[
            { q: 'How long do withdrawals take?', a: 'Withdrawal requests are held as pending until processed by our payment partner — this is not instant.' },
            { q: 'What happens if no one wins a round?', a: 'If nobody selected the drawn number, everyone in that room is fully refunded automatically.' },
            { q: 'Is the draw fair?', a: 'Yes — each room publishes a cryptographic commitment before it opens, and reveals the seed after the draw so anyone can independently verify the result.' },
          ].map((item) => (
            <div key={item.q} style={{ background: 'var(--surface)', padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.q}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
