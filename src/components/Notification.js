import React from 'react';

const Notification = ({ notification }) => {
  if (!notification) return null;
  const bg = notification.type === 'success'
    ? 'rgba(16,185,129,0.93)' : 'rgba(239,68,68,0.93)';
  return (
    <div style={{
      position: 'fixed', top: 72, right: 20,
      background: bg, color: '#fff',
      padding: '11px 18px', borderRadius: 12,
      fontSize: 13, fontWeight: 700, zIndex: 9999,
      boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
    }}>
      {notification.type === 'success' ? '✅' : '❌'} {notification.msg}
    </div>
  );
};

export default Notification;
