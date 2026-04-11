import React from 'react'

export default function Card({ title, value, unit, status, icon, sub }) {
  const statusColor = status === 'Good' ? '#00e676' : status === 'Warning' ? '#ffab00' : status === 'Bad' ? '#ff1744' : '#00d4ff'

  return (
    <div style={{
      background: '#111318', border: '1px solid #1e2530',
      borderTop: `2px solid ${statusColor || '#1e2530'}`,
      borderRadius: 4, padding: '16px 18px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <span style={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: '#5a6478', fontFamily: 'Share Tech Mono' }}>
          {title}
        </span>
        {icon && <span style={{ fontSize: 18, color: statusColor || '#5a6478' }}>{icon}</span>}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ fontSize: 28, fontWeight: 700, fontFamily: 'Share Tech Mono', color: statusColor || '#e0e6f0' }}>
          {value ?? '—'}
        </span>
        {unit && <span style={{ fontSize: 13, color: '#5a6478', fontFamily: 'Share Tech Mono' }}>{unit}</span>}
      </div>
      {sub && <div style={{ marginTop: 6, fontSize: 12, color: '#5a6478' }}>{sub}</div>}
    </div>
  )
}
