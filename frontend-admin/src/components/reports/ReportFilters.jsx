import React from 'react';
import Select from '../common/Select';
import Input from '../common/Input';
import Button from '../common/Button';

const TYPES = ['', 'DEPOSIT', 'WITHDRAW', 'ENTRY_FEE', 'WINNING', 'BONUS', 'REFUND'];

export default function ReportFilters({ filters, onChange, onExportCsv }) {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end', flexWrap: 'wrap', marginBottom: 18 }}>
      <div style={{ width: 190 }}>
        <Select
          label="Transaction type"
          value={filters.type}
          onChange={(e) => onChange({ ...filters, type: e.target.value })}
        >
          {TYPES.map((t) => (
            <option key={t || 'all'} value={t}>{t || 'All types'}</option>
          ))}
        </Select>
      </div>
      <div style={{ width: 170 }}>
        <Input
          label="From"
          type="date"
          value={filters.from}
          onChange={(e) => onChange({ ...filters, from: e.target.value })}
        />
      </div>
      <div style={{ width: 170 }}>
        <Input
          label="To"
          type="date"
          value={filters.to}
          onChange={(e) => onChange({ ...filters, to: e.target.value })}
        />
      </div>
      <Button variant="outline" onClick={onExportCsv}>Export CSV</Button>
    </div>
  );
}
