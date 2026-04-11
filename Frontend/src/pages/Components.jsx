import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMachine, getRealtime } from '../services/api'

const COMPONENTS = [
  { id: 'bearing',  name: 'Bearing Assembly',  icon: '◎', checkFn: r => r.vibration > 6 ? 'Bad' : r.vibration > 4 ? 'Warning' : 'Good' },
  { id: 'motor',    name: 'Motor Windings',     icon: '⚙', checkFn: r => r.current > 10 ? 'Bad' : r.current > 7 ? 'Warning' : 'Good' },
  { id: 'cooling',  name: 'Cooling System',     icon: '❄', checkFn: r => r.temperature > 80 ? 'Bad' : r.temperature > 60 ? 'Warning' : 'Good' },
  { id: 'shaft',    name: 'Drive Shaft',        icon: '⬡', checkFn: r => r.rpm < 200 ? 'Bad' : r.rpm < 1680 ? 'Warning' : 'Good' },
  { id: 'power',    name: 'Power Supply',       icon: '⚡', checkFn: r => r.current > 13 ? 'Bad' : r.current > 9 ? 'Warning' : 'Good' },
  { id: 'sensor',   name: 'Sensor Array',       icon: '◈', checkFn: () => 'Good' },
]

export default function Components() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [machine, setMachine] = useState(null)
  const [reading, setReading] = useState(null)

  useEffect(() => {
    getMachine(id).then(r => setMachine(r.data.data)).catch(() => {})
    getRealtime(id).then(r => setReading(r.data.data)).catch(() => {})
  }, [id])

  const statusColor = s => s === 'Good' ? '#00e676' : s === 'Warning' ? '#ffab00' : '#ff1744'
  const statusBg    = s => s === 'Good' ? 'rgba(0,230,118,0.08)' : s === 'Warning' ? 'rgba(255,171,0,0.08)' : 'rgba(255,23,68,0.08)'

  return (
    <div style={{ paddingTop: 52 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={() => navigate(`/machines/${id}`)} style={{
          background: 'transparent', border: '1px solid #1e2530', color: '#5a6478',
          padding: '4px 12px', borderRadius: 3, cursor: 'pointer', fontFamily: 'Share Tech Mono', fontSize: 11
        }}>← BACK</button>
        <div className="page-title" style={{ margin: 0, border: 'none', padding: 0 }}>
          ⬡ Components — {machine?.name}
        </div>
      </div>

      {reading && (
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 14, marginBottom: 20,
          display: 'flex', gap: 24, flexWrap: 'wrap', fontFamily: 'Share Tech Mono', fontSize: 12 }}>
          {[
            ['TEMP', `${reading.temperature}°C`],
            ['CURRENT', `${reading.current}A`],
            ['RPM', reading.rpm],
            ['VIBRATION', `${reading.vibration} mm/s`],
            ['ML STATUS', reading.status],
          ].map(([k, v]) => (
            <div key={k}>
              <span style={{ color: '#5a6478' }}>{k}: </span>
              <span style={{ color: '#00d4ff' }}>{v}</span>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 14 }}>
        {COMPONENTS.map(comp => {
          const status = reading ? comp.checkFn(reading) : 'Good'
          const color  = statusColor(status)
          const bg     = statusBg(status)
          return (
            <div key={comp.id} style={{
              background: '#111318', border: `1px solid ${color}33`,
              borderLeft: `3px solid ${color}`,
              borderRadius: 4, padding: 18,
              background: bg,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 24 }}>{comp.icon}</span>
                <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{comp.name}</div>
              <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono' }}>
                {status === 'Bad' ? '⚠ Requires immediate attention' :
                 status === 'Warning' ? '⚡ Monitor closely' : '✓ Operating normally'}
              </div>
              {reading && (
                <div style={{ marginTop: 10, padding: '6px 10px', background: 'rgba(0,0,0,0.3)', borderRadius: 3 }}>
                  <span style={{ fontFamily: 'Share Tech Mono', fontSize: 11, color: color }}>
                    Health: {status === 'Good' ? '100%' : status === 'Warning' ? '60%' : '25%'}
                  </span>
                  <div style={{ marginTop: 4, height: 4, background: '#1e2530', borderRadius: 2 }}>
                    <div style={{
                      height: '100%', borderRadius: 2, background: color,
                      width: status === 'Good' ? '100%' : status === 'Warning' ? '60%' : '25%',
                      transition: 'width 0.5s'
                    }} />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
