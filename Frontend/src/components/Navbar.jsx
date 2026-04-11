import React from 'react'

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 220, right: 0, height: 52,
      background: '#0d1017', borderBottom: '1px solid #1e2530',
      display: 'flex', alignItems: 'center', padding: '0 24px',
      justifyContent: 'space-between', zIndex: 100,
    }}>
      <div style={{ fontFamily: 'Share Tech Mono', color: '#00d4ff', fontSize: 13, letterSpacing: 2 }}>
        ⬡ INDUSTRIAL MONITOR v1.0
      </div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <span style={{ fontFamily: 'Share Tech Mono', fontSize: 12, color: '#5a6478' }}>
          {new Date().toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
        </span>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(0,230,118,0.1)', border: '1px solid #00e676',
          borderRadius: 3, padding: '3px 10px', fontSize: 12,
          fontFamily: 'Share Tech Mono', color: '#00e676'
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00e676', display: 'inline-block', animation: 'pulse 1.4s infinite' }} />
          LIVE
        </span>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </nav>
  )
}
