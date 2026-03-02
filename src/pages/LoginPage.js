import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FormInput } from '../components/Modal';

const LoginPage = () => {
  const { login } = useAuth();
  const [form,  setForm]  = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = () => {
    const ok = login(form.username, form.password);
    if (!ok) setError('Invalid credentials. Please try again.');
    else setError('');
  };

  const autoFill = (u, p) => { setForm({ username: u, password: p }); setError(''); };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#0d1526 0%,#0f2a4a 50%,#0d1526 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: '44px 38px 32px', width: '100%', maxWidth: 410 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{ fontSize: 52, marginBottom: 6 }}>🏙️</div>
          <div style={{ fontSize: 27, fontWeight: 800, color: '#38bdf8', letterSpacing: '-0.5px' }}>SmartCity</div>
          <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 3 }}>Urban Management Platform</div>
        </div>

        {/* Error */}
        {error && (
          <div style={{ background: 'rgba(239,68,68,0.13)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 9, padding: '9px 13px', color: '#f87171', fontSize: 13, marginBottom: 14, textAlign: 'center' }}>
            {error}
          </div>
        )}

        {/* Fields */}
        <FormInput label="Username" placeholder="Enter username" value={form.username}
          onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />
        <FormInput label="Password" type="password" placeholder="Enter password" value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()} />

        <button onClick={handleLogin} style={{ width: '100%', background: 'linear-gradient(135deg,#0ea5e9,#2563eb)', border: 'none', borderRadius: 12, padding: 13, color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 4 }}>
          Sign In →
        </button>

        {/* ── Credentials shown at bottom of login ── */}
        <div style={{ marginTop: 26, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#475569', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>
            🔑 Demo Credentials
          </div>
          {[['👨‍💼 Admin', 'admin', 'admin123'], ['👤 User', 'user', 'user123']].map(([role, u, p]) => (
            <div key={u}
              onClick={() => autoFill(u, p)}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 9, padding: '9px 13px', marginBottom: 7, cursor: 'pointer' }}>
              <span style={{ fontSize: 13, color: '#94a3b8' }}>{role}</span>
              <span style={{ fontSize: 12, color: '#38bdf8', fontFamily: 'monospace', fontWeight: 700 }}>{u} / {p}</span>
            </div>
          ))}
          <div style={{ fontSize: 11, color: '#475569', textAlign: 'center', marginTop: 6 }}>
            👆 Click a row to auto-fill credentials
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
