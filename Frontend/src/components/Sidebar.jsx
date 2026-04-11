import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/',          icon: '⬡', label: 'Dashboard'  },
  { to: '/machines',  icon: '⚙', label: 'Machines'   },
  { to: '/realtime',  icon: '◉', label: 'Realtime'   },
  { to: '/alerts',    icon: '⚠', label: 'Alerts'     },
  { to: '/analytics', icon: '◈', label: 'Analytics'  },
]

export default function Sidebar() {
  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0, width: 220,
      background: '#0d1017', borderRight: '1px solid #1e2530',
      display: 'flex', flexDirection: 'column', zIndex: 200,
    }}>
      {/* Logo */}
      <div style={{
        padding: '20px 18px 16px', borderBottom: '1px solid #1e2530',
      }}>
        <div style={{ color: '#00d4ff', fontFamily: 'Share Tech Mono', fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>
          MachineIQ
        </div>
        <div style={{ color: '#5a6478', fontSize: 11, marginTop: 2, fontFamily: 'Share Tech Mono' }}>
          USAGE ANALYZER
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        {links.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 18px', textDecoration: 'none',
              fontFamily: 'Rajdhani', fontWeight: 600, fontSize: 14,
              letterSpacing: 1, textTransform: 'uppercase',
              color: isActive ? '#00d4ff' : '#5a6478',
              background: isActive ? 'rgba(0,212,255,0.07)' : 'transparent',
              borderLeft: isActive ? '2px solid #00d4ff' : '2px solid transparent',
              transition: 'all 0.15s',
            })}>
            <span style={{ fontSize: 16 }}>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '14px 18px', borderTop: '1px solid #1e2530', color: '#2a3040', fontSize: 11, fontFamily: 'Share Tech Mono' }}>
        © 2025 MachineIQ
      </div>
    </aside>
  )
}
