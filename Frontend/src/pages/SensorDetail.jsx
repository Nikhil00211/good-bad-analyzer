import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getSensor, getMachine } from '../services/api'
import { LineChart } from '../components/Chart'

export default function SensorDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [machine, setMachine] = useState(null)
  const [history, setHistory] = useState([])

  useEffect(() => {
    getMachine(id).then(r => setMachine(r.data.data)).catch(() => {})
    getSensor(id).then(r => setHistory(r.data.data?.history || [])).catch(() => {})
  }, [id])

  const labels = history.map(r => new Date(r.timestamp).toLocaleTimeString())

  const mkDataset = (label, key, color) => ({
    label, data: history.map(r => r[key]),
    borderColor: color, backgroundColor: color + '22',
    borderWidth: 2, pointRadius: 2, tension: 0.4, fill: true,
  })

  return (
    <div style={{ paddingTop: 52 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={() => navigate(`/machines/${id}`)} style={{
          background: 'transparent', border: '1px solid #1e2530', color: '#5a6478',
          padding: '4px 12px', borderRadius: 3, cursor: 'pointer', fontFamily: 'Share Tech Mono', fontSize: 11
        }}>← BACK</button>
        <div className="page-title" style={{ margin: 0, border: 'none', padding: 0 }}>
          ◎ Sensor History — {machine?.name}
        </div>
      </div>

      {history.length === 0 ? (
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 40, textAlign: 'center' }}>
          <div style={{ fontFamily: 'Share Tech Mono', color: '#5a6478', fontSize: 13 }}>
            NO SENSOR DATA YET<br />
            <span style={{ fontSize: 11 }}>Visit the Realtime page to start collecting data for this machine</span>
          </div>
          <button onClick={() => navigate(`/realtime?machine=${id}`)} style={{
            marginTop: 14, background: 'rgba(0,230,118,0.1)', border: '1px solid #00e676', color: '#00e676',
            padding: '8px 20px', borderRadius: 3, cursor: 'pointer', fontFamily: 'Share Tech Mono', fontSize: 12
          }}>◉ GO TO REALTIME</button>
        </div>
      ) : (
        <>
          {/* Latest Reading */}
          {history.length > 0 && (() => {
            const latest = history[history.length - 1]
            const statusColor = latest.status === 'Good' ? '#00e676' : latest.status === 'Warning' ? '#ffab00' : '#ff1744'
            return (
              <div style={{ background: '#111318', border: `1px solid ${statusColor}44`, borderRadius: 4, padding: 16, marginBottom: 16,
                display: 'flex', gap: 30, alignItems: 'center', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 10, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2 }}>LATEST STATUS</div>
                  <span className={`badge badge-${latest.status.toLowerCase()}`} style={{ marginTop: 4, display: 'inline-block' }}>{latest.status}</span>
                </div>
                {[
                  ['TEMP', `${latest.temperature}°C`],
                  ['CURRENT', `${latest.current}A`],
                  ['RPM', latest.rpm],
                  ['VIBRATION', `${latest.vibration} mm/s`],
                  ['CONFIDENCE', `${(latest.confidence * 100).toFixed(0)}%`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 10, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2 }}>{k}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'Share Tech Mono', color: statusColor }}>{v}</div>
                  </div>
                ))}
              </div>
            )
          })()}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { title: 'Temperature (°C)', key: 'temperature', color: '#ff6b35' },
              { title: 'Current (A)', key: 'current', color: '#ffab00' },
              { title: 'RPM', key: 'rpm', color: '#00d4ff' },
              { title: 'Vibration (mm/s)', key: 'vibration', color: '#ff1744' },
            ].map(({ title, key, color }) => (
              <div key={key} style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 16 }}>
                <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 10 }}>{title.toUpperCase()}</div>
                <LineChart labels={labels} datasets={[mkDataset(title, key, color)]} height={160} />
              </div>
            ))}
          </div>

          {/* ML Result Table */}
          <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 16, marginTop: 16 }}>
            <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 12 }}>
              ML CLASSIFICATION LOG
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #1e2530' }}>
                    {['Time', 'Temp', 'Current', 'RPM', 'Vibration', 'Status', 'Confidence'].map(h => (
                      <th key={h} style={{ padding: '6px 10px', textAlign: 'left', color: '#5a6478', fontFamily: 'Share Tech Mono', fontSize: 10, letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...history].reverse().slice(0, 15).map((r, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #0d1017' }}>
                      <td style={{ padding: '6px 10px', fontFamily: 'Share Tech Mono', color: '#5a6478' }}>{new Date(r.timestamp).toLocaleTimeString()}</td>
                      <td style={{ padding: '6px 10px', fontFamily: 'Share Tech Mono' }}>{r.temperature}°C</td>
                      <td style={{ padding: '6px 10px', fontFamily: 'Share Tech Mono' }}>{r.current}A</td>
                      <td style={{ padding: '6px 10px', fontFamily: 'Share Tech Mono' }}>{r.rpm}</td>
                      <td style={{ padding: '6px 10px', fontFamily: 'Share Tech Mono' }}>{r.vibration}</td>
                      <td style={{ padding: '6px 10px' }}><span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span></td>
                      <td style={{ padding: '6px 10px', fontFamily: 'Share Tech Mono', color: '#5a6478' }}>{(r.confidence * 100).toFixed(0)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
