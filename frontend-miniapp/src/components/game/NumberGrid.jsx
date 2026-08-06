import React from 'react';

// cards: one entry PER NUMBER (already aggregated by the backend across all
// underlying card units for that number) — { number, status: 'AVAILABLE' | 'SOLD_OUT' }.
// A number only becomes SOLD_OUT once every card slot behind it is reserved.
// yourNumbers: array — a player can hold several numbers in the same room.
export default function NumberGrid({ cards, yourNumbers = [], onSelect, disabled }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(10, 1fr)',
        gap: 6,
      }}
    >
      {cards.map((card) => {
        const isMine = yourNumbers.includes(card.number);
        const isTaken = card.status === 'SOLD_OUT' && !isMine;

        return (
          <button
            key={card.number}
            disabled={disabled || isTaken || isMine}
            onClick={() => onSelect(card.number)}
            className="tabular"
            style={{
              aspectRatio: '1',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              border: isMine ? '1.5px solid var(--gold)' : '1px solid var(--border)',
              background: isMine
                ? 'var(--gradient-gold)'
                : isTaken
                ? 'var(--surface)'
                : 'var(--surface-alt)',
              color: isMine ? '#1A1408' : isTaken ? 'var(--text-faint)' : 'var(--text)',
              opacity: isTaken ? 0.45 : 1,
            }}
          >
            {card.number}
          </button>
        );
      })}
    </div>
  );
}
