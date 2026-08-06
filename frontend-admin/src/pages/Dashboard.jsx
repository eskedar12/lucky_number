import React, { useEffect, useState } from 'react';
import { dashboardApi, adminGameApi } from '../services/api';
import StatCard from '../components/dashboard/StatCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatCurrency, formatNumber } from '../utils/format';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const [{ data: dashboardData }, { data: gamesData }] = await Promise.all([
          dashboardApi.getSummary(),
          adminGameApi.list({ pageSize: 8 }),
        ]);
        if (cancelled) return;

        setSummary(dashboardData);
        setChartData(
          [...gamesData.items].reverse().map((g) => ({
            label: g.room_code?.slice(-6) || g.id.slice(0, 6),
            revenue: g.prizePool || 0,
          }))
        );
      } catch (err) {
        if (!cancelled) setError(err.message || 'Could not load dashboard data.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
        <LoadingSpinner size={30} />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ color: 'var(--danger)', background: 'var(--danger-soft)', padding: 16, borderRadius: 12 }}>
        {error}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
        }}
      >
        <StatCard label="Total players" value={formatNumber(summary.totalUsers)} tone="violet" />
        <StatCard label="Active games" value={formatNumber(summary.activeGames)} tone="success" hint="Waiting, running, or shuffling" />
        <StatCard label="Total entries" value={formatNumber(summary.totalEntries)} />
        <StatCard label="Total revenue" value={formatCurrency(summary.totalRevenue)} hint="Completed entry fees" />
        <StatCard label="Winners paid" value={formatNumber(summary.totalWinnersPaid)} tone="violet" />
      </div>

      {chartData.length > 0 && <RevenueChart data={chartData} />}
    </div>
  );
}
