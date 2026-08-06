import React, { useState } from 'react';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';

const defaults = {
  name: '',
  numberRangeMin: 1,
  numberRangeMax: 60,
  cardsPerNumber: 10,
  entryFee: 10,
  systemFeePercent: 10,
  countdownSeconds: 120,
  minParticipation: 1,
};

export default function GameFormModal({ open, onClose, onSubmit, submitting }) {
  const [form, setForm] = useState(defaults);
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Room name is required.';
    if (Number(form.numberRangeMax) <= Number(form.numberRangeMin)) {
      e.numberRangeMax = 'Max must be greater than min.';
    }
    if (Number(form.cardsPerNumber) < 1) e.cardsPerNumber = 'Must be at least 1.';
    if (Number(form.entryFee) <= 0) e.entryFee = 'Must be greater than 0.';
    if (Number(form.systemFeePercent) < 0 || Number(form.systemFeePercent) > 100) {
      e.systemFeePercent = 'Must be between 0 and 100.';
    }
    if (Number(form.countdownSeconds) < 10) e.countdownSeconds = 'Must be at least 10 seconds.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(evt) {
    evt.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      numberRangeMin: Math.round(Number(form.numberRangeMin)),
      numberRangeMax: Math.round(Number(form.numberRangeMax)),
      cardsPerNumber: Math.round(Number(form.cardsPerNumber)),
      entryFee: Number(form.entryFee),
      systemFeePercent: Number(form.systemFeePercent),
      countdownSeconds: Math.round(Number(form.countdownSeconds)),
      minParticipation: Math.round(Number(form.minParticipation)) || 1,
    });
  }

  const totalCards = Math.max(0, (Number(form.numberRangeMax) - Number(form.numberRangeMin) + 1)) * Number(form.cardsPerNumber || 0);

  return (
    <Modal open={open} onClose={onClose} title="Create game room" width={560}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input
          label="Room name"
          placeholder="e.g. Evening Shuffle #14"
          value={form.name}
          error={errors.name}
          onChange={(e) => update('name', e.target.value)}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Input
            label="Number range — min"
            type="number"
            value={form.numberRangeMin}
            step="1"
            onChange={(e) => update('numberRangeMin', e.target.value)}
          />
          <Input
            label="Number range — max"
            type="number"
            value={form.numberRangeMax}
            step="1"
            error={errors.numberRangeMax}
            onChange={(e) => update('numberRangeMax', e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Input
            label="Cards per number"
            type="number"
            value={form.cardsPerNumber}
            step="1"
            error={errors.cardsPerNumber}
            onChange={(e) => update('cardsPerNumber', e.target.value)}
          />
          <Input
            label="Minimum participation"
            type="number"
            value={form.minParticipation}
            step="1"
            onChange={(e) => update('minParticipation', e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Input
            label="Entry fee (ETB)"
            type="number"
            step="0.01"
            value={form.entryFee}
            error={errors.entryFee}
            onChange={(e) => update('entryFee', e.target.value)}
          />
          <Input
            label="System fee (%)"
            type="number"
            step="0.01"
            value={form.systemFeePercent}
            error={errors.systemFeePercent}
            onChange={(e) => update('systemFeePercent', e.target.value)}
          />
        </div>

        <Input
          label="Countdown duration (seconds)"
          type="number"
          value={form.countdownSeconds}
          step="1"
          error={errors.countdownSeconds}
          onChange={(e) => update('countdownSeconds', e.target.value)}
        />

        <div
          style={{
            background: 'var(--gold-soft)',
            border: '1px solid var(--gold-dark)',
            borderRadius: 10,
            padding: '10px 14px',
            fontSize: 13,
            color: 'var(--gold-light)',
          }}
        >
          This will generate {totalCards.toLocaleString()} cards and open the room immediately (Section 5.2).
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
          <Button type="button" variant="ghost" onClick={onClose} style={{ flex: 1 }}>
            Cancel
          </Button>
          <Button type="submit" variant="gold" loading={submitting} style={{ flex: 1 }}>
            Create room
          </Button>
        </div>
      </form>
    </Modal>
  );
}
