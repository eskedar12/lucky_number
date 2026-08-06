import React, { useEffect, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { adminGameApi } from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Select from '../components/common/Select';
import Pagination from '../components/common/Pagination';
import LoadingSpinner from '../components/common/LoadingSpinner';
import GameTable from '../components/games/GameTable';
import GameFormModal from '../components/games/GameFormModal';
import CancelConfirmModal from '../components/games/CancelConfirmModal';

const PAGE_SIZE = 10;
const STATUSES = ['', 'WAITING', 'RUNNING', 'SHUFFLING', 'COMPLETED', 'CANCELLED'];

export default function Games() {
  const admin = useSelector((s) => s.auth.admin);
  const isAdministrator = admin?.role === 'ADMINISTRATOR';

  const [games, setGames] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await adminGameApi.list({ page, pageSize: PAGE_SIZE, status: status || undefined });
      setGames(data.items);
      setTotal(data.total);
    } catch (err) {
      setError(err.message || 'Could not load game rooms.');
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  async function handleCreate(payload) {
    setCreating(true);
    try {
      await adminGameApi.create(payload);
      setCreateOpen(false);
      setPage(1);
      setStatus('');
      await load();
      setToast('Game room created and opened for selection.');
    } catch (err) {
      setError(err.message || 'Could not create the room.');
    } finally {
      setCreating(false);
    }
  }

  async function handleCancel() {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await adminGameApi.cancel(cancelTarget.id);
      setCancelTarget(null);
      await load();
      setToast('Room cancelled and entry fees refunded.');
    } catch (err) {
      setError(err.message || 'Could not cancel the room.');
    } finally {
      setCancelling(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ width: 200 }}>
          <Select label="Filter by status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            {STATUSES.map((s) => (
              <option key={s || 'all'} value={s}>{s || 'All statuses'}</option>
            ))}
          </Select>
        </div>

        {isAdministrator && (
          <Button variant="gold" onClick={() => setCreateOpen(true)}>+ Create room</Button>
        )}
      </div>

      {toast && (
        <div style={{ background: 'var(--success-soft)', color: 'var(--success)', padding: '10px 14px', borderRadius: 10, fontSize: 13 }}>
          {toast}
        </div>
      )}

      {error && (
        <div style={{ background: 'var(--danger-soft)', color: 'var(--danger)', padding: '10px 14px', borderRadius: 10, fontSize: 13 }}>
          {error}
        </div>
      )}

      <Card style={{ padding: 0 }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 50 }}>
            <LoadingSpinner size={28} />
          </div>
        ) : (
          <div style={{ padding: 8 }}>
            <GameTable games={games} onCancel={(g) => setCancelTarget(g)} />
          </div>
        )}
      </Card>

      <Pagination page={page} pageSize={PAGE_SIZE} total={total} onChange={setPage} />

      <GameFormModal open={createOpen} onClose={() => setCreateOpen(false)} onSubmit={handleCreate} submitting={creating} />
      <CancelConfirmModal
        open={Boolean(cancelTarget)}
        game={cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
        submitting={cancelling}
      />
    </div>
  );
}
