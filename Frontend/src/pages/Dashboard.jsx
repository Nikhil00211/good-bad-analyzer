import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import { DonutChart } from '../components/Chart'
import { getMachines, getAnalytics, getAlerts } from '../services/api'

export default function Dashboard() {
  const [machines, setMachines] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [alerts, setAlerts] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getMachines().then(r => setMachines(r.data.data)).catch(() => {})
    getAnalytics().then(r => setAnalytics(r.data.data)).catch(() => {})
    getAlerts().then(r => setAlerts(r.data.data || [])).catch(() => {})
  }, [])

  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && !a.acknowledged)

  return (
    <div style={{ paddingTop: 52 }}>
      <div className="page-title">⬡ System Dashboard</div>

      {/* Summary Cards */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <Card title="Total Machines" value={machines.length} icon="⚙" />
        <Card title="Total Readings" value={analytics?.total_readings ?? 0} icon="◎" />
        <Card
          title="Critical Alerts"
          value={criticalAlerts.length}
          icon="⚠"
          status={criticalAlerts.length > 0 ? 'Bad' : 'Good'}
        />
        <Card
          title="Good Usage %"
          value={analytics?.good_pct ?? 0}
          unit="%"
          icon="✓"
          status={analytics?.good_pct > 70 ? 'Good' : analytics?.good_pct > 40 ? 'Warning' : 'Bad'}
        />
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* ML Status Donut */}
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 18 }}>
          <div style={{ color: '#5a6478', fontSize: 11, fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 14 }}>
            ML CLASSIFICATION BREAKDOWN
          </div>
          {analytics?.total_readings > 0 ? (
            <DonutChart
              labels={['Good', 'Warning', 'Bad']}
              data={[analytics.good_pct, analytics.warning_pct, analytics.bad_pct]}
              height={220}
            />
          ) : (
            <div style={{ height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5a6478', fontFamily: 'Share Tech Mono', fontSize: 12 }}>
              NO DATA — VISIT REALTIME PAGE TO COLLECT DATA
            </div>
          )}
        </div>

        {/* Avg Metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card title="Avg Temperature" value={analytics?.avg_temperature ?? '—'} unit="°C"
            status={analytics?.avg_temperature > 80 ? 'Bad' : analytics?.avg_temperature > 60 ? 'Warning' : 'Good'} />
          <Card title="Avg Current" value={analytics?.avg_current ?? '—'} unit="A"
            status={analytics?.avg_current > 10 ? 'Bad' : analytics?.avg_current > 7 ? 'Warning' : 'Good'} />
          <Card title="Avg RPM" value={analytics?.avg_rpm ?? '—'} unit="rpm" />
          <Card title="Avg Vibration" value={analytics?.avg_vibration ?? '—'} unit="mm/s"
            status={analytics?.avg_vibration > 6 ? 'Bad' : analytics?.avg_vibration > 4 ? 'Warning' : 'Good'} />
        </div>
      </div>

      {/* Machine Status Table */}
      <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 18, marginBottom: 20 }}>
        <div style={{ color: '#5a6478', fontSize: 11, fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 14 }}>
          MACHINE STATUS OVERVIEW
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #1e2530' }}>
              {['Machine', 'Location', 'Type', 'Action'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: '#5a6478', fontSize: 11, fontFamily: 'Share Tech Mono', letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {machines.map(m => (
              <tr key={m.id} style={{ borderBottom: '1px solid #141820' }}
                onMouseEnter={e => e.currentTarget.style.background = '#141820'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '10px 12px', fontWeight: 600 }}>{m.name}</td>
                <td style={{ padding: '10px 12px', color: '#5a6478', fontSize: 13 }}>{m.location}</td>
                <td style={{ padding: '10px 12px', color: '#5a6478', fontSize: 13 }}>{m.type}</td>
                <td style={{ padding: '10px 12px' }}>
                  <button onClick={() => navigate(`/machines/${m.id}`)} style={{
                    background: 'rgba(0,212,255,0.1)', border: '1px solid #00d4ff',
                    color: '#00d4ff', padding: '4px 14px', borderRadius: 3, cursor: 'pointer',
                    fontFamily: 'Share Tech Mono', fontSize: 11, letterSpacing: 1
                  }}>VIEW →</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
