import React, { useEffect, useState } from 'react';
import { adminAnnouncementApi } from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Modal from '../components/common/Modal';

const TYPE_OPTIONS = [
  { value: 'BANNER', label: 'Banner' },
  { value: 'ANNOUNCEMENT', label: 'Announcement' },
];

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState('ANNOUNCEMENT');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const { data } = await adminAnnouncementApi.list();
      setAnnouncements(data);
    } catch (err) {
      setError(err.message || 'Could not load announcements.');
    } finally {
      setLoading(false);
    }
  }

  function openEditor(item) {
    setEditing(item || null);
    setTitle(item?.title || '');
    setMessage(item?.body || '');
    setType(item?.type || 'ANNOUNCEMENT');
    setModalOpen(true);
  }

  function closeEditor() {
    setModalOpen(false);
    setEditing(null);
    setTitle('');
    setMessage('');
    setType('ANNOUNCEMENT');
  }

  async function handleSave(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const payload = { title, body: message, type };
      if (editing) {
        await adminAnnouncementApi.update(editing.id, payload);
      } else {
        await adminAnnouncementApi.create(payload);
      }
      closeEditor();
      await load();
    } catch (err) {
      setError(err.message || 'Could not save announcement.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm('Delete this announcement?')) return;
    setSubmitting(true);
    try {
      await adminAnnouncementApi.remove(item.id);
      await load();
    } catch (err) {
      setError(err.message || 'Could not delete announcement.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22 }}>Announcements</h2>
          <p style={{ margin: '6px 0 0', color: 'var(--text-muted)' }}>
            Manage banners and announcements shown to players in the mini app.
          </p>
        </div>
        <Button onClick={() => openEditor(null)}>Create announcement</Button>
      </div>

      {error && (
        <div style={{ background: 'var(--danger-soft)', color: 'var(--danger)', padding: 14, borderRadius: 12 }}>
          {error}
        </div>
      )}

      <Card style={{ padding: 0 }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
            <LoadingSpinner size={28} />
          </div>
        ) : announcements.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>
            No announcements yet. Create one to show players important updates.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>Type</th>
                  <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>Title</th>
                  <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>Message</th>
                  <th style={{ textAlign: 'right', padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {announcements.map((announcement) => (
                  <tr key={announcement.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '12px 16px' }}>{announcement.type}</td>
                    <td style={{ padding: '12px 16px' }}>{announcement.title}</td>
                    <td style={{ padding: '12px 16px' }}>{announcement.body}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <Button variant="outline" size="sm" onClick={() => openEditor(announcement)}>
                        Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleDelete(announcement)} style={{ marginLeft: 8 }}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={modalOpen} onClose={closeEditor} title={editing ? 'Edit announcement' : 'Create announcement'} width={540}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 16 }}>
            <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <Select label="Type" value={type} onChange={(e) => setType(e.target.value)}>
              {TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Input
              label="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              textarea
              rows={6}
            />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="ghost" onClick={closeEditor} type="button" style={{ flex: 1 }}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" loading={submitting} style={{ flex: 1 }}>
              {editing ? 'Save changes' : 'Create announcement'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
