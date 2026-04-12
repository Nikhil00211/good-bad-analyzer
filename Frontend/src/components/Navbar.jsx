import React, { useState, useEffect } from 'react'
import { useSimulation } from '../context/SimulationContext'

export default function Navbar() {
  const { running, setRunning } = useSimulation()
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 220, right: 0, height: 52,
      background: '#FFFFFF', borderBottom: '1px solid #E5E5EA',
      display: 'flex', alignItems: 'center', padding: '0 24px',
      justifyContent: 'space-between', zIndex: 100,
    }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", color: '#007AFF', fontSize: 13, letterSpacing: 1.5, fontWeight: 600 }}>
        ⬡ NEXUS MONITOR <span style={{ color: '#6E6E73', fontSize: 11 }}>v2.0</span>
      </div>

      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#6E6E73' }}>
          {time.toLocaleTimeString()} · {time.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>

        <button
          onClick={() => setRunning(r => !r)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: running ? 'rgba(255,59,48,0.08)' : 'rgba(52,199,89,0.08)',
            border: `1px solid ${running ? '#FF3B30' : '#34C759'}`,
            borderRadius: 10, padding: '4px 12px', fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            color: running ? '#FF3B30' : '#34C759',
            cursor: 'pointer', transition: 'all 0.2s',
          }}
        >
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: running ? '#FF3B30' : '#34C759',
            display: 'inline-block',
            animation: running ? 'pulse 1.2s infinite' : 'none',
          }} />
          {running ? '■ STOP SIM' : '▶ START SIM'}
        </button>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </nav>
  )
}
