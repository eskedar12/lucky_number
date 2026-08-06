import React from 'react';
import { statusColors } from '../../theme/colors';

export default function Badge({ children, tone }) {
  const colors = statusColors[tone] || statusColors[children] || { fg: 'var(--text-muted)', bg: 'var(--surface-alt)' };
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 10px',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: 0.3,
        color: colors.fg,
        background: colors.bg,
        textTransform: 'capitalize',
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: colors.fg, flexShrink: 0 }} />
      {children?.toLowerCase?.() || children}
    </span>
  );
}
