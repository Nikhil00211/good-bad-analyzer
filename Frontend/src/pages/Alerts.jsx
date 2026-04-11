import React, { useEffect, useState } from 'react'
import { getAlerts, acknowledgeAlert } from '../services/api'

export default function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [filter, setFilter] = useState('all')

  const load = () => getAlerts().then(r => setAlerts(r.data.data || [])).catch(() => {})

  useEffect(() => { load() }, [])

  const handleAck = (id) => {
    acknowledgeAlert(id).then(() => load()).catch(() => {})
  }

  const filtered = filter === 'all' ? alerts
    : filter === 'unack' ? alerts.filter(a => !a.acknowledged)
    : alerts.filter(a => a.severity === filter)

  const counts = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    warning:  alerts.filter(a => a.severity === 'warning').length,
    unack:    alerts.filter(a => !a.acknowledged).length,
  }

  return (
    <div style={{ paddingTop: 52 }}>
      <div className="page-title">⚠ Alerts</div>

      {/* Summary */}
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { label: 'CRITICAL', count: counts.critical, color: '#ff1744' },
          { label: 'WARNING',  count: counts.warning,  color: '#ffab00' },
          { label: 'UNACKNOWLEDGED', count: counts.unack, color: '#00d4ff' },
        ].map(({ label, count, color }) => (
          <div key={label} style={{ background: '#111318', border: `1px solid ${color}33`, borderTop: `2px solid ${color}`, borderRadius: 4, padding: 16 }}>
            <div style={{ fontSize: 10, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2 }}>{label}</div>
            <div style={{ fontSize: 30, fontWeight: 700, fontFamily: 'Share Tech Mono', color, marginTop: 4 }}>{count}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['all','ALL'],['unack','UNACK'],['critical','CRITICAL'],['warning','WARNING']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)} style={{
            padding: '5px 14px', borderRadius: 3, cursor: 'pointer',
            fontFamily: 'Share Tech Mono', fontSize: 11, letterSpacing: 1,
            background: filter === val ? 'rgba(0,212,255,0.12)' : 'transparent',
            border: `1px solid ${filter === val ? '#00d4ff' : '#1e2530'}`,
            color: filter === val ? '#00d4ff' : '#5a6478',
          }}>{label}</button>
        ))}
        <button onClick={load} style={{
          marginLeft: 'auto', padding: '5px 14px', borderRadius: 3, cursor: 'pointer',
          fontFamily: 'Share Tech Mono', fontSize: 11, letterSpacing: 1,
          background: 'transparent', border: '1px solid #1e2530', color: '#5a6478'
        }}>↻ REFRESH</button>
      </div>

      {/* Alert List */}
      <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', fontFamily: 'Share Tech Mono', color: '#5a6478', fontSize: 12 }}>
            NO ALERTS FOUND
          </div>
        ) : filtered.map(a => (
          <div key={a.id} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
            borderBottom: '1px solid #0d1017',
            opacity: a.acknowledged ? 0.45 : 1,
            background: a.acknowledged ? 'transparent' : a.severity === 'critical' ? 'rgba(255,23,68,0.03)' : 'rgba(255,171,0,0.03)',
          }}>
            <span className={`badge badge-${a.severity === 'critical' ? 'bad' : 'warning'}`} style={{ minWidth: 64, textAlign: 'center' }}>
              {a.severity}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, marginBottom: 2 }}>{a.message}</div>
              <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono' }}>
                {a.machine_name} · {new Date(a.timestamp).toLocaleString()}
              </div>
            </div>
            {!a.acknowledged ? (
              <button onClick={() => handleAck(a.id)} style={{
                background: 'transparent', border: '1px solid #1e2530', color: '#5a6478',
                padding: '4px 12px', borderRadius: 3, cursor: 'pointer',
                fontFamily: 'Share Tech Mono', fontSize: 10, whiteSpace: 'nowrap'
              }}>ACK</button>
            ) : (
              <span style={{ fontFamily: 'Share Tech Mono', fontSize: 10, color: '#5a6478' }}>✓ ACK</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
