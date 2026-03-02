import React from 'react';
import { STATUS_COLORS } from '../utils/constants';

const Badge = ({ status }) => {
  const c = STATUS_COLORS[status] || { bg: '#f3f4f6', color: '#374151', dot: '#6b7280' };
  return (
    <span style={{
      background: c.bg, color: c.color,
      padding: '3px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 700,
      display: 'inline-flex', alignItems: 'center', gap: 5,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.dot, display: 'inline-block' }} />
      {status}
    </span>
  );
};

export default Badge;
