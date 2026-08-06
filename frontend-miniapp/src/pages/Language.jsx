import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { userApi } from '../services/api';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'am', label: 'አማርኛ (Amharic)' },
  { code: 'om', label: 'Afaan Oromoo' },
];

export default function Language() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    userApi.getProfile().then(({ data }) => setCurrent(data.language || 'en'));
  }, []);

  const handleSelect = async (code) => {
    if (code === current) return;
    setSaving(true);
    try {
      await userApi.updateProfile({ language: code });
      setCurrent(code);
    } catch (err) {
      alert(err.message || 'Could not update language');
    } finally {
      setSaving(false);
    }
  };

  if (current === null) {
    return (
      <div>
        <Header title="Language" showBack right={<span />} />
        <div style={{ padding: 60 }}><LoadingSpinner /></div>
      </div>
    );
  }

  return (
    <div>
      <Header title="Language" showBack right={<span />} />
      <div style={{ padding: '0 20px 20px' }}>
        <Card>
          {LANGUAGES.map((l, i) => (
            <button
              key={l.code}
              onClick={() => handleSelect(l.code)}
              disabled={saving}
              style={{
                width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '14px 4px', borderBottom: i < LANGUAGES.length - 1 ? '1px solid var(--border)' : 'none',
                fontSize: 15, color: 'var(--text)',
              }}
            >
              {l.label}
              {current === l.code && <span style={{ color: 'var(--gold)' }}>✓</span>}
            </button>
          ))}
        </Card>
      </div>
    </div>
  );
}
