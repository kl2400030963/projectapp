import React from 'react';

export const Modal = ({ onClose, children }) => (
  <div
    onClick={onClose}
    style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 20, padding: 28, width: '100%', maxWidth: 460,
        maxHeight: '88vh', overflowY: 'auto',
      }}
    >
      {children}
    </div>
  </div>
);

export const ModalTitle = ({ children }) => (
  <div style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9', marginBottom: 18 }}>
    {children}
  </div>
);

export const ModalFooter = ({ onCancel, onSave, saveLabel = 'Save' }) => (
  <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
    <button onClick={onCancel} style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 9, padding: 11, color: '#94a3b8', cursor: 'pointer', fontWeight: 600 }}>
      Cancel
    </button>
    <button onClick={onSave} style={{ flex: 1, background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', border: 'none', borderRadius: 9, padding: 11, color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
      {saveLabel}
    </button>
  </div>
);

const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 9, padding: '9px 13px', color: '#e2e8f0', fontSize: 13, marginBottom: 10, boxSizing: 'border-box', outline: 'none' };
const labelStyle = { fontSize: 11, color: '#94a3b8', fontWeight: 700, marginBottom: 3, display: 'block' };

export const FormInput    = ({ label, ...props }) => <div><label style={labelStyle}>{label}</label><input    style={inputStyle}                          {...props} /></div>;
export const FormSelect   = ({ label, children, ...props }) => <div><label style={labelStyle}>{label}</label><select   style={{ ...inputStyle, background: '#1a2540' }} {...props}>{children}</select></div>;
export const FormTextarea = ({ label, ...props }) => <div><label style={labelStyle}>{label}</label><textarea style={{ ...inputStyle, resize: 'vertical', minHeight: 72 }} {...props} /></div>;
