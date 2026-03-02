import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCity } from '../context/CityContext';
import Badge from '../components/Badge';
import { Modal, ModalTitle, ModalFooter, FormInput, FormSelect } from '../components/Modal';
import Notification from '../components/Notification';
import useModal from '../hooks/useModal';
import useNotification from '../hooks/useNotification';
import { filterItems } from '../utils/helpers';

const ServicesPage = () => {
  const { user } = useAuth();
  const { services, saveService } = useCity();
  const { modal, form, setForm, openModal, closeModal } = useModal();
  const { notification, notify } = useNotification();
  const [search, setSearch] = useState('');

  const filtered = filterItems(services, search, ['name', 'category']);
  const sf = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSave = () => {
    saveService(form);
    closeModal();
    notify(form.id ? 'Service updated!' : 'Service added!');
  };

  return (
    <div>
      <Notification notification={notification} />
      <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4, letterSpacing: '-0.5px' }}>Public Services</div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 22 }}>
        {user?.role === 'admin' ? 'Manage all city public services' : 'Browse available city services'}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18, alignItems: 'center' }}>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search services…"
          style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, padding: '9px 14px', color: '#e2e8f0', fontSize: 13, outline: 'none' }} />
        {user?.role === 'admin' && (
          <button onClick={() => openModal('svc')} style={{ background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', border: 'none', borderRadius: 10, padding: '9px 18px', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            + Add Service
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
        {filtered.map((s) => (
          <div key={s.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>{s.name}</div>
              <Badge status={s.status} />
            </div>
            <div style={{ fontSize: 11, background: 'rgba(56,189,248,0.1)', color: '#38bdf8', padding: '2px 9px', borderRadius: 20, fontWeight: 700, display: 'inline-block', marginBottom: 9 }}>{s.category}</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>{s.description}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>Coverage</span>
              <span style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 600 }}>{s.coverage}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>Contact</span>
              <span style={{ fontSize: 12, color: '#38bdf8', fontWeight: 600 }}>{s.contact}</span>
            </div>
            {user?.role === 'admin' && (
              <button onClick={() => openModal('svc', s)} style={{ marginTop: 12, width: '100%', background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.2)', color: '#38bdf8', padding: '6px 0', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>
                ✏️ Edit
              </button>
            )}
          </div>
        ))}
      </div>

      {modal === 'svc' && (
        <Modal onClose={closeModal}>
          <ModalTitle>{form.id ? 'Edit Service' : 'Add New Service'}</ModalTitle>
          <FormInput label="Service Name"  value={form.name        || ''} onChange={sf('name')}        />
          <FormInput label="Category"      value={form.category    || ''} onChange={sf('category')}    />
          <FormInput label="Description"   value={form.description || ''} onChange={sf('description')} />
          <FormInput label="Coverage"      value={form.coverage    || ''} onChange={sf('coverage')}    />
          <FormInput label="Contact"       value={form.contact     || ''} onChange={sf('contact')}     />
          <FormSelect label="Status" value={form.status || 'Operational'} onChange={sf('status')}>
            <option>Operational</option>
            <option>Partial</option>
            <option>Under Maintenance</option>
          </FormSelect>
          <ModalFooter onCancel={closeModal} onSave={handleSave} />
        </Modal>
      )}
    </div>
  );
};

export default ServicesPage;
