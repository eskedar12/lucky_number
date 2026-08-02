import React from 'react';

// Circular countdown used only during the SHUFFLING state — the one moment
// in the app where the violet accent takes over from gold, signaling
// "the outcome is being decided right now."
export default function DrawWheel({ secondsLeft, size = 220 }) {
  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, secondsLeft / 10));
  const offset = circumference * (1 - progress);

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="drawGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--gold-light)" />
            <stop offset="100%" stopColor="var(--violet)" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--border)"
          strokeWidth={10}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#drawGradient)"
          strokeWidth={10}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s linear' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: 13, letterSpacing: 1.5, color: 'var(--text-muted)' }}>
          DRAW IN
        </span>
        <span
          className="tabular"
          style={{ fontSize: 44, fontWeight: 700, color: 'var(--violet-light)' }}
        >
          {String(Math.max(0, secondsLeft)).padStart(2, '0')}
        </span>
        <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>Stay tuned</span>
      </div>
    </div>
  );
}
