import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Card from '../common/Card';
import { formatCurrency } from '../../utils/format';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'var(--surface-alt)',
        border: '1px solid var(--border-strong)',
        borderRadius: 10,
        padding: '8px 12px',
        fontSize: 12,
      }}
    >
      <div style={{ color: 'var(--text-muted)', marginBottom: 4 }}>{label}</div>
      <div style={{ color: 'var(--gold-light)', fontWeight: 700 }}>{formatCurrency(payload[0].value)}</div>
    </div>
  );
}

export default function RevenueChart({ data }) {
  return (
    <Card style={{ padding: '20px 12px 8px' }}>
      <div style={{ padding: '0 14px 12px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600 }}>
          Entry-fee revenue trend
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 2 }}>
          Completed entry fees collected, most recent rooms first
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 6, right: 16, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0B429" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#F0B429" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2B2718" vertical={false} />
          <XAxis dataKey="label" stroke="#6E6552" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#6E6552" fontSize={11} tickLine={false} axisLine={false} width={40} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="revenue" stroke="#F0B429" strokeWidth={2} fill="url(#goldFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
