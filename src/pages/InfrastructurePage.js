import React from 'react';
import { useCity } from '../context/CityContext';
import Badge from '../components/Badge';
import { Modal, ModalTitle, ModalFooter, FormInput, FormSelect, FormTextarea } from '../components/Modal';
import Notification from '../components/Notification';
import useModal from '../hooks/useModal';
import useNotification from '../hooks/useNotification';

const InfrastructurePage = () => {
  const { infrastructure, saveInfrastructure } = useCity();
  const { modal, form, setForm, openModal, closeModal } = useModal();
  const { notification, notify } = useNotification();

  const sf = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = () => {
    saveInfrastructure(form);
    closeModal();
    notify('Infrastructure record saved!');
  };

  const th = { textAlign: 'left', padding: '9px 13px', borderBottom: '1px solid rgba(255,255,255,0.08)', color: '#64748b', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.8 };
  const td = { padding: '11px 13px', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#e2e8f0', verticalAlign: 'middle' };

  return (
    <div>
      <Notification notification={notification} />
      <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4, letterSpacing: '-0.5px' }}>Infrastructure</div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 22 }}>Monitor and manage city infrastructure data</div>

      <div style={{ marginBottom: 18 }}>
        <button onClick={() => openModal('infra')} style={{ background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', border: 'none', borderRadius: 10, padding: '9px 18px', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + Add Record
        </button>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr>
              {['Name', 'Type', 'Status', 'Last Inspected', 'Notes', 'Action'].map((h, i) => (
                <th key={i} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {infrastructure.map((inf) => (
              <tr key={inf.id}>
                <td style={{ ...td, fontWeight: 700 }}>{inf.name}</td>
                <td style={{ ...td, color: '#64748b' }}>{inf.type}</td>
                <td style={td}><Badge status={inf.status} /></td>
                <td style={{ ...td, color: '#64748b' }}>{inf.lastInspected}</td>
                <td style={{ ...td, color: '#94a3b8', maxWidth: 180, fontSize: 12 }}>{inf.notes}</td>
                <td style={td}>
                  <button onClick={() => openModal('infra', inf)} style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8', padding: '5px 11px', borderRadius: 7, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === 'infra' && (
        <Modal onClose={closeModal}>
          <ModalTitle>{form.id ? 'Edit Infrastructure' : 'Add Infrastructure'}</ModalTitle>
          <FormInput    label="Name"                       value={form.name          || ''} onChange={sf('name')}          />
          <FormInput    label="Type"                       value={form.type          || ''} onChange={sf('type')}          />
          <FormInput    label="Last Inspected (YYYY-MM-DD)" value={form.lastInspected || ''} onChange={sf('lastInspected')} />
          <FormSelect   label="Status" value={form.status || 'Good'} onChange={sf('status')}>
            <option>Good</option>
            <option>Needs Attention</option>
            <option>Under Maintenance</option>
          </FormSelect>
          <FormTextarea label="Notes" value={form.notes || ''} onChange={sf('notes')} />
          <ModalFooter onCancel={closeModal} onSave={handleSave} />
        </Modal>
      )}
    </div>
  );
};

export default InfrastructurePage;
