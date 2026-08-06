import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

export default function UserStatusModal({ open, onClose, onConfirm, user, submitting }) {
  const suspending = user?.status === 'ACTIVE';
  return (
    <Modal open={open} onClose={onClose} title={suspending ? 'Suspend player' : 'Reactivate player'} width={420}>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
        {suspending ? (
          <>
            <strong style={{ color: 'var(--text)' }}>{user?.first_name}</strong> will lose access to the Mini App
            immediately and won&apos;t be able to join or select cards until reactivated.
          </>
        ) : (
          <>
            <strong style={{ color: 'var(--text)' }}>{user?.first_name}</strong> will regain full access to the
            Mini App.
          </>
        )}
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
        <Button variant="ghost" onClick={onClose} style={{ flex: 1 }}>
          Cancel
        </Button>
        <Button variant={suspending ? 'danger' : 'gold'} onClick={onConfirm} loading={submitting} style={{ flex: 1 }}>
          {suspending ? 'Suspend' : 'Reactivate'}
        </Button>
      </div>
    </Modal>
  );
}
