import React from 'react';
import { useCity } from '../context/CityContext';
import { stars } from '../utils/helpers';

const AmenitiesPage = () => {
  const { amenities } = useCity();

  return (
    <div>
      <div style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', marginBottom: 4, letterSpacing: '-0.5px' }}>City Amenities</div>
      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 22 }}>Explore parks, libraries, sports centres and more</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 14 }}>
        {amenities.map((a) => (
          <div key={a.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>{a.name}</div>
              <span style={{ fontSize: 11, background: 'rgba(139,92,246,0.12)', color: '#a78bfa', padding: '2px 9px', borderRadius: 20, fontWeight: 700 }}>{a.type}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>📍 Location</span>
              <span style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 600 }}>{a.location}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>⏰ Timings</span>
              <span style={{ fontSize: 12, color: '#e2e8f0', fontWeight: 600 }}>{a.timings}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: '#64748b' }}>Rating</span>
              <span style={{ color: '#f59e0b', fontWeight: 700 }}>{stars(a.rating)} {a.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesPage;
