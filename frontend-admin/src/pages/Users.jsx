import React, { useEffect, useState, useCallback } from 'react';
import { adminUserApi } from '../services/api';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Pagination from '../components/common/Pagination';
import LoadingSpinner from '../components/common/LoadingSpinner';
import UserTable from '../components/users/UserTable';
import UserStatusModal from '../components/users/UserStatusModal';
import UserVerificationModal from '../components/users/UserVerificationModal';

const PAGE_SIZE = 20;

export default function Users() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const [target, setTarget] = useState(null);
  const [verificationTarget, setVerificationTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setDebouncedSearch(search); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await adminUserApi.list({ page, pageSize: PAGE_SIZE, search: debouncedSearch || undefined });
      setUsers(data.items);
      setTotal(data.total);
    } catch (err) {
      setError(err.message || 'Could not load players.');
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  async function handleConfirm() {
    if (!target) return;
    setSubmitting(true);
    try {
      const nextStatus = target.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
      await adminUserApi.updateStatus(target.id, nextStatus);
      setTarget(null);
      await load();
      setToast(nextStatus === 'SUSPENDED' ? 'Player suspended.' : 'Player reactivated.');
    } catch (err) {
      setError(err.message || 'Could not update this player.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerificationChange(verificationStatus) {
    if (!verificationTarget) return;
    setVerifying(true);
    try {
      await adminUserApi.updateVerification(verificationTarget.id, verificationStatus);
      setVerificationTarget(null);
      await load();
      setToast('Verification status updated.');
    } catch (err) {
      setError(err.message || 'Could not update verification status.');
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 320 }}>
        <Input
          label="Search players"
          placeholder="Search by name or username"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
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
            <UserTable users={users} onToggleStatus={(u) => setTarget(u)} onReview={(u) => setVerificationTarget(u)} />
          </div>
        )}
      </Card>

      <Pagination page={page} pageSize={PAGE_SIZE} total={total} onChange={setPage} />

      <UserStatusModal
        open={Boolean(target)}
        user={target}
        onClose={() => setTarget(null)}
        onConfirm={handleConfirm}
        submitting={submitting}
      />
      <UserVerificationModal
        open={Boolean(verificationTarget)}
        user={verificationTarget}
        onClose={() => setVerificationTarget(null)}
        onConfirm={handleVerificationChange}
        submitting={verifying}
      />
    </div>
  );
}
