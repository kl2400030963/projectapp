import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCity } from '../context/CityContext';
import { Modal, ModalTitle, ModalFooter, FormSelect, FormTextarea } from '../components/Modal';
import Notification from '../components/Notification';
import useModal from '../hooks/useModal';
import useNotification from '../hooks/useNotification';
import { stars, todayDate } from '../utils/helpers';

const FeedbackPage = () => {
  const { user } = useAuth();
  const { feedback, amenities, addFeedback } = useCity();
  const { modal, form, setForm, openModal, closeModal } = useModal();
  const { notification, notify } = useNotification();

  const sf = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const displayFeedback = user?.role === 'user'
    ? feedback.filter((f) => f.user === user.name)
    : feedback;

  const handleSubmit = () => {
    addFeedback({ ...form, user: user.name, date: todayDate(), rating: Number(form.rating) || 5 });
    closeModal();
    notify('Feedback submitted, thank you!');
  };

  return (
    <div>
      <Notification notification={notification} />
      <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4, letterSpacing: '-0.5px' }}>
        {user?.role === 'admin' ? 'Citizen Feedback' : 'My Feedback'}
      </div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 22 }}>Ratings and comments on city amenities</div>

      <div style={{ marginBottom: 18 }}>
        <button onClick={() => openModal('fb', { rating: 5 })} style={{ background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', border: 'none', borderRadius: 10, padding: '9px 18px', color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
          + Add Feedback
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 14 }}>
        {displayFeedback.map((f) => (
          <div key={f.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>{f.amenity}</div>
              <span style={{ color: '#f59e0b', fontSize: 15 }}>{stars(f.rating)}</span>
            </div>
            <div style={{ fontSize: 13, color: '#94a3b8', fontStyle: 'italic', marginBottom: 12 }}>"{f.comment}"</div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>👤 {f.user}</span>
              <span style={{ fontSize: 12, color: '#64748b' }}>{f.date}</span>
            </div>
          </div>
        ))}
      </div>

      {modal === 'fb' && (
        <Modal onClose={closeModal}>
          <ModalTitle>Share Your Feedback</ModalTitle>
          <FormSelect label="Amenity" value={form.amenity || ''} onChange={sf('amenity')}>
            <option value="">Select amenity…</option>
            {amenities.map((a) => <option key={a.id}>{a.name}</option>)}
          </FormSelect>
          <FormSelect label="Rating" value={form.rating || 5} onChange={sf('rating')}>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>{'★'.repeat(r)} ({r}/5)</option>
            ))}
          </FormSelect>
          <FormTextarea label="Comment" placeholder="Share your experience…" value={form.comment || ''} onChange={sf('comment')} />
          <ModalFooter onCancel={closeModal} onSave={handleSubmit} saveLabel="Submit Feedback" />
        </Modal>
      )}
    </div>
  );
};

export default FeedbackPage;
