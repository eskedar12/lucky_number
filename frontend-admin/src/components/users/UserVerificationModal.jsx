import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Select from '../common/Select';

const VERIFICATION_OPTIONS = [
  { value: 'UNVERIFIED', label: 'Unverified' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'VERIFIED', label: 'Verified' },
  { value: 'REJECTED', label: 'Rejected' },
];

export default function UserVerificationModal({ open, onClose, onConfirm, user, submitting }) {
  const [verificationStatus, setVerificationStatus] = useState(user?.verification_status || 'UNVERIFIED');

  useEffect(() => {
    if (user) {
      setVerificationStatus(user.verification_status || 'UNVERIFIED');
    }
  }, [user]);

  function handleSubmit(event) {
    event.preventDefault();
    onConfirm(verificationStatus);
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={user ? `Review ${user.first_name || user.username || 'Player'}` : 'Review player'}
      width={520}
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div style={{ marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Verification status</div>
          <Select
            value={verificationStatus}
            onChange={(e) => setVerificationStatus(e.target.value)}
          >
            {VERIFICATION_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <div style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6 }}>
          Changing verification status will update the player's access and eligibility for bonuses. Use "Verified" for confirmed accounts, "Rejected" for invalid submissions, and "Pending" while awaiting review.
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <Button variant="ghost" onClick={onClose} type="button" style={{ flex: 1 }}>
            Cancel
          </Button>
          <Button type="submit" variant="gold" loading={submitting} style={{ flex: 1 }}>
            Save status
          </Button>
        </div>
      </form>
    </Modal>
  );
}
