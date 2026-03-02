import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_NAV, USER_NAV } from '../utils/constants';

const Sidebar = ({ active, onChange }) => {
  const { user } = useAuth();
  const navItems = user?.role === 'admin' ? ADMIN_NAV : USER_NAV;

  return (
    <div style={{
      width: 220, background: 'rgba(255,255,255,0.02)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      minHeight: 'calc(100vh - 60px)', padding: '18px 10px', flexShrink: 0,
    }}>
      {navItems.map((item) => (
        <div
          key={item.id}
          onClick={() => onChange(item.id)}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 14px', borderRadius: 10, cursor: 'pointer', marginBottom: 4,
            fontSize: 13, fontWeight: 600,
            background: active === item.id ? 'rgba(56,189,248,0.1)' : 'transparent',
            color:      active === item.id ? '#38bdf8' : '#94a3b8',
            border:     active === item.id ? '1px solid rgba(56,189,248,0.2)' : '1px solid transparent',
            transition: 'all 0.18s',
          }}
        >
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
