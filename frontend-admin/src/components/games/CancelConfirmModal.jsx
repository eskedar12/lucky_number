import React from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';

export default function CancelConfirmModal({ open, onClose, onConfirm, game, submitting }) {
  return (
    <Modal open={open} onClose={onClose} title="Cancel game room" width={440}>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>
        Cancelling <strong style={{ color: 'var(--text)' }}>{game?.name}</strong> will void the room and refund
        every entry fee already collected in full (Section 5.8). This action cannot be undone.
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
        <Button variant="ghost" onClick={onClose} style={{ flex: 1 }}>
          Keep room
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={submitting} style={{ flex: 1 }}>
          Cancel &amp; refund
        </Button>
      </div>
    </Modal>
  );
}
