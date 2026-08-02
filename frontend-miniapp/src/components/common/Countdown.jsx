import React from 'react';

function format(seconds) {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export default function Countdown({ seconds, urgent = false, size = 15 }) {
  return (
    <span
      className="tabular"
      style={{
        fontSize: size,
        fontWeight: 600,
        color: urgent || seconds <= 10 ? 'var(--danger)' : 'var(--gold-light)',
      }}
    >
      {format(seconds)}
    </span>
  );
}
