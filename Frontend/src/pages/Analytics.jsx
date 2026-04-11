import React, { useEffect, useState } from 'react'
import { getAnalytics } from '../services/api'
import { DonutChart, BarChart } from '../components/Chart'
import Card from '../components/Card'

export default function Analytics() {
  const [data, setData] = useState(null)

  useEffect(() => {
    getAnalytics().then(r => setData(r.data.data)).catch(() => {})
  }, [])

  if (!data) return <div style={{ paddingTop: 70, color: '#5a6478', fontFamily: 'Share Tech Mono' }}>Loading...</div>

  const perMachine = data.per_machine || []

  return (
    <div style={{ paddingTop: 52 }}>
      <div className="page-title">◈ Analytics</div>

      {/* KPI Row */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <Card title="Total Readings"  value={data.total_readings} icon="◎" />
        <Card title="Good %"    value={data.good_pct}    unit="%"  status="Good"    icon="✓" />
        <Card title="Warning %"  value={data.warning_pct}  unit="%"  status="Warning" icon="⚡" />
        <Card title="Bad %"     value={data.bad_pct}     unit="%"  status="Bad"     icon="✗" />
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Donut */}
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 18 }}>
          <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 14 }}>
            STATUS DISTRIBUTION
          </div>
          {data.total_readings > 0 ? (
            <DonutChart
              labels={['Good', 'Warning', 'Bad']}
              data={[data.good_pct, data.warning_pct, data.bad_pct]}
              height={240}
            />
          ) : (
            <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5a6478', fontFamily: 'Share Tech Mono', fontSize: 12 }}>
              NO DATA — START REALTIME MONITORING
            </div>
          )}
        </div>

        {/* Per-machine bars */}
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 18 }}>
          <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 14 }}>
            GOOD % PER MACHINE
          </div>
          {perMachine.length > 0 ? (
            <BarChart
              labels={perMachine.map(m => m.machine_name)}
              datasets={[{
                label: 'Good %',
                data: perMachine.map(m => m.good_pct),
                backgroundColor: perMachine.map(m => m.good_pct > 70 ? 'rgba(0,230,118,0.6)' : m.good_pct > 40 ? 'rgba(255,171,0,0.6)' : 'rgba(255,23,68,0.6)'),
                borderColor: perMachine.map(m => m.good_pct > 70 ? '#00e676' : m.good_pct > 40 ? '#ffab00' : '#ff1744'),
                borderWidth: 1,
              }]}
              height={240}
            />
          ) : (
            <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5a6478', fontFamily: 'Share Tech Mono', fontSize: 12 }}>
              NO DATA
            </div>
          )}
        </div>
      </div>

      {/* Avg Sensor Metrics */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <Card title="Avg Temperature" value={data.avg_temperature} unit="°C"
          status={data.avg_temperature > 80 ? 'Bad' : data.avg_temperature > 60 ? 'Warning' : 'Good'} />
        <Card title="Avg Current"     value={data.avg_current}     unit="A"
          status={data.avg_current > 10 ? 'Bad' : data.avg_current > 7 ? 'Warning' : 'Good'} />
        <Card title="Avg RPM"         value={data.avg_rpm}         unit="rpm" />
        <Card title="Avg Vibration"   value={data.avg_vibration}   unit="mm/s"
          status={data.avg_vibration > 6 ? 'Bad' : data.avg_vibration > 4 ? 'Warning' : 'Good'} />
      </div>

      {/* Per-machine table */}
      {perMachine.length > 0 && (
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 18 }}>
          <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 12 }}>
            PER MACHINE BREAKDOWN
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #1e2530' }}>
                {['Machine', 'Readings', 'Last Status', 'Last Temp', 'Last RPM', 'Good %', 'Bad %'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: '#5a6478', fontSize: 10, fontFamily: 'Share Tech Mono', letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {perMachine.map(m => (
                <tr key={m.machine_id} style={{ borderBottom: '1px solid #0d1017' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 600 }}>{m.machine_name}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'Share Tech Mono', color: '#5a6478' }}>{m.readings}</td>
                  <td style={{ padding: '10px 12px' }}><span className={`badge badge-${m.last_status.toLowerCase()}`}>{m.last_status}</span></td>
                  <td style={{ padding: '10px 12px', fontFamily: 'Share Tech Mono' }}>{m.last_temp}°C</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'Share Tech Mono' }}>{m.last_rpm}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'Share Tech Mono', color: '#00e676' }}>{m.good_pct}%</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'Share Tech Mono', color: '#ff1744' }}>{m.bad_pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
