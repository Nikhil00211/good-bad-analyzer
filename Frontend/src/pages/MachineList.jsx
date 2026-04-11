import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMachines } from '../services/api'

export default function MachineList() {
  const [machines, setMachines] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getMachines().then(r => setMachines(r.data.data)).catch(() => {})
  }, [])

  return (
    <div style={{ paddingTop: 52 }}>
      <div className="page-title">⚙ Machine Registry</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {machines.map(m => (
          <div key={m.id} style={{
            background: '#111318', border: '1px solid #1e2530', borderRadius: 4,
            padding: 20, cursor: 'pointer', transition: 'border-color 0.15s, transform 0.15s',
          }}
            onClick={() => navigate(`/machines/${m.id}`)}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4ff'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e2530'; e.currentTarget.style.transform = 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontFamily: 'Share Tech Mono', fontSize: 11, color: '#5a6478', letterSpacing: 2 }}>
                ID-{String(m.id).padStart(3, '0')}
              </span>
              <span style={{ fontSize: 22 }}>⚙</span>
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{m.name}</div>
            <div style={{ fontSize: 13, color: '#5a6478', marginBottom: 4 }}>📍 {m.location}</div>
            <div style={{ fontSize: 13, color: '#5a6478', marginBottom: 14 }}>🔧 {m.type}</div>
            <div style={{
              display: 'flex', gap: 8, flexWrap: 'wrap'
            }}>
              <button onClick={e => { e.stopPropagation(); navigate(`/machines/${m.id}`) }}
                style={{ flex: 1, background: 'rgba(0,212,255,0.08)', border: '1px solid #00d4ff', color: '#00d4ff', padding: '6px 0', borderRadius: 3, cursor: 'pointer', fontFamily: 'Share Tech Mono', fontSize: 11 }}>
                DETAIL
              </button>
              <button onClick={e => { e.stopPropagation(); navigate(`/realtime?machine=${m.id}`) }}
                style={{ flex: 1, background: 'rgba(0,230,118,0.08)', border: '1px solid #00e676', color: '#00e676', padding: '6px 0', borderRadius: 3, cursor: 'pointer', fontFamily: 'Share Tech Mono', fontSize: 11 }}>
                LIVE
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
