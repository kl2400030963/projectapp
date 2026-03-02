import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCity } from '../context/CityContext';
import Badge from '../components/Badge';
import { Modal, ModalTitle, ModalFooter, FormInput, FormSelect, FormTextarea } from '../components/Modal';
import Notification from '../components/Notification';
import useModal from '../hooks/useModal';
import useNotification from '../hooks/useNotification';
import { todayDate } from '../utils/helpers';

const IssuesPage = () => {
  const { user } = useAuth();
  const { issues, services, addIssue, updateIssueStatus } = useCity();
  const { modal, form, setForm, openModal, closeModal } = useModal();
  const { notification, notify } = useNotification();

  const sf = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const displayIssues = user?.role === 'user'
    ? issues.filter((i) => i.reportedBy === user.name)
    : issues;

  const handleSubmit = () => {
    addIssue({ ...form, reportedBy: user.name, date: todayDate(), status: 'Pending' });
    closeModal();
    notify('Issue reported successfully!');
  };

  const th = { textAlign: 'left', padding: '9px 13px', borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#64748b', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.8 };
  const td = { padding: '11px 13px', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#e2e8f0', verticalAlign: 'middle' };

  return (
    <div>
      <Notification notification={notification} />
      <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4, letterSpacing: '-0.5px' }}>
        {user?.role === 'admin' ? 'Reported Issues' : 'Report an Issue'}
      </div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 22 }}>
        {user?.role === 'admin' ? 'Review and update citizen-reported issues' : 'Submit a problem with any city service'}
      </div>

      <div style={{ marginBottom: 18 }}>
        <button onClick={() => openModal('issue')} style={{ background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', border: 'none', borderRadius: 10, padding: '9px 18px', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + Report New Issue
        </button>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Title', 'Service', 'Reported By', 'Date', 'Status', user?.role === 'admin' ? 'Update Status' : ''].map((h, i) => (
                <th key={i} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayIssues.map((iss) => (
              <tr key={iss.id}>
                <td style={{ ...td, fontWeight: 700 }}>{iss.title}</td>
                <td style={{ ...td, color: '#64748b' }}>{iss.service}</td>
                <td style={{ ...td, color: '#94a3b8' }}>{iss.reportedBy}</td>
                <td style={{ ...td, color: '#64748b' }}>{iss.date}</td>
                <td style={td}><Badge status={iss.status} /></td>
                {user?.role === 'admin' && (
                  <td style={td}>
                    <select value={iss.status}
                      onChange={(e) => { updateIssueStatus(iss.id, e.target.value); notify('Status updated!'); }}
                      style={{ background: '#1a2540', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 7, padding: '5px 9px', color: '#e2e8f0', fontSize: 12, outline: 'none' }}>
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === 'issue' && (
        <Modal onClose={closeModal}>
          <ModalTitle>Report an Issue</ModalTitle>
          <FormInput    label="Issue Title"    placeholder="Brief title of the issue"  value={form.title       || ''} onChange={sf('title')}       />
          <FormSelect   label="Related Service" value={form.service || ''} onChange={sf('service')}>
            <option value="">Select a service…</option>
            {services.map((s) => <option key={s.id}>{s.name}</option>)}
          </FormSelect>
          <FormTextarea label="Description"   placeholder="Describe the issue…" value={form.description || ''} onChange={sf('description')} />
          <ModalFooter onCancel={closeModal} onSave={handleSubmit} saveLabel="Submit Report" />
        </Modal>
      )}
    </div>
  );
};

export default IssuesPage;
