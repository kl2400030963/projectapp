import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <div style={{
      background: 'rgba(13,21,38,0.97)', backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      padding: '0 24px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', height: 60,
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{ fontSize: 20, fontWeight: 800, color: '#38bdf8', letterSpacing: '-0.5px' }}>
        🏙️ SmartCity
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 13, color: '#94a3b8' }}>{user?.name}</span>
        <span style={{
          background: 'rgba(56,189,248,0.13)', border: '1px solid rgba(56,189,248,0.28)',
          color: '#38bdf8', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
        }}>
          {user?.role?.toUpperCase()}
        </span>
        <button onClick={logout} style={{
          background: 'rgba(239,68,68,0.13)', border: '1px solid rgba(239,68,68,0.25)',
          color: '#f87171', padding: '6px 14px', borderRadius: 8,
          fontSize: 13, cursor: 'pointer', fontWeight: 700,
        }}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
