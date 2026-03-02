import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCity } from '../context/CityContext';
import Badge from '../components/Badge';
import { formatDate, stars } from '../utils/helpers';

const card = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 };

const DashboardPage = () => {
  const { user } = useAuth();
  const { services, infrastructure, issues, feedback, amenities } = useCity();

  const stats = [
    { label: 'Active Services',   value: `${services.filter((s) => s.status === 'Operational').length}/${services.length}`,         icon: '🔧', color: '#10b981' },
    { label: 'Infrastructure OK', value: `${infrastructure.filter((i) => i.status === 'Good').length}/${infrastructure.length}`,    icon: '🏗️', color: '#38bdf8' },
    { label: 'Pending Issues',    value: issues.filter((i) => i.status === 'Pending').length,                                       icon: '⚠️', color: '#f59e0b' },
    { label: 'City Amenities',    value: amenities.length,                                                                           icon: '🌳', color: '#8b5cf6' },
  ];

  return (
    <div>
      <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4, letterSpacing: '-0.5px' }}>
        Welcome, {user?.name}! 👋
      </div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 24 }}>
        {formatDate(new Date().toISOString())}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 26 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: `linear-gradient(135deg,${s.color}22,${s.color}0a)`, border: `1px solid ${s.color}30`, borderRadius: 16, padding: '18px 20px' }}>
            <div style={{ fontSize: 26 }}>{s.icon}</div>
            <div style={{ fontSize: 34, fontWeight: 800, color: s.color, lineHeight: 1.1, marginTop: 4 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent rows */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
        <div style={card}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 14 }}>🔔 Recent Issues</div>
          {[...issues].reverse().slice(0, 3).map((iss) => (
            <div key={iss.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{iss.title}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{iss.service} · {iss.date}</div>
              </div>
              <Badge status={iss.status} />
            </div>
          ))}
        </div>

        <div style={card}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 14 }}>⭐ Recent Feedback</div>
          {[...feedback].reverse().slice(0, 3).map((f) => (
            <div key={f.id} style={{ padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{f.amenity}</span>
                <span style={{ color: '#f59e0b' }}>{stars(f.rating)}</span>
              </div>
              <div style={{ fontSize: 12, color: '#94a3b8', fontStyle: 'italic' }}>"{f.comment}"</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
