import React, { useEffect, useState, useRef, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getMachines, getRealtime } from '../services/api'
import { LineChart } from '../components/Chart'

const MAX_POINTS = 30

export default function Realtime() {
  const [searchParams] = useSearchParams()
  const [machines, setMachines] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [reading, setReading] = useState(null)
  const [history, setHistory] = useState({ temp: [], current: [], rpm: [], vib: [], labels: [] })
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    getMachines().then(r => {
      const ms = r.data.data
      setMachines(ms)
      const preselect = searchParams.get('machine')
      setSelectedId(preselect ? Number(preselect) : ms[0]?.id)
    }).catch(() => {})
    return () => clearInterval(intervalRef.current)
  }, [])

  const fetchReading = useCallback(() => {
    if (!selectedId) return
    getRealtime(selectedId).then(r => {
      const d = r.data.data
      setReading(d)
      setHistory(prev => {
        const push = (arr, val) => [...arr, val].slice(-MAX_POINTS)
        return {
          temp:    push(prev.temp,    d.temperature),
          current: push(prev.current, d.current),
          rpm:     push(prev.rpm,     d.rpm),
          vib:     push(prev.vib,     d.vibration),
          labels:  push(prev.labels,  new Date(d.timestamp).toLocaleTimeString()),
        }
      })
    }).catch(() => {})
  }, [selectedId])

  useEffect(() => {
    if (running) {
      fetchReading()
      intervalRef.current = setInterval(fetchReading, 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, fetchReading])

  const handleSelect = (id) => {
    setSelectedId(id)
    setReading(null)
    setHistory({ temp: [], current: [], rpm: [], vib: [], labels: [] })
  }

  const statusColor = s => s === 'Good' ? '#00e676' : s === 'Warning' ? '#ffab00' : s === 'Bad' ? '#ff1744' : '#5a6478'

  const mkDs = (label, data, color) => ({
    label, data, borderColor: color, backgroundColor: color + '15',
    borderWidth: 2, pointRadius: 0, tension: 0.4, fill: true,
  })

  return (
    <div style={{ paddingTop: 52 }}>
      <div className="page-title">◉ Realtime Monitor</div>

      {/* Machine Selector + Controls */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {machines.map(m => (
            <button key={m.id} onClick={() => handleSelect(m.id)} style={{
              padding: '6px 16px', borderRadius: 3, cursor: 'pointer',
              fontFamily: 'Share Tech Mono', fontSize: 12, letterSpacing: 1,
              background: selectedId === m.id ? 'rgba(0,212,255,0.15)' : 'transparent',
              border: `1px solid ${selectedId === m.id ? '#00d4ff' : '#1e2530'}`,
              color: selectedId === m.id ? '#00d4ff' : '#5a6478',
            }}>{m.name}</button>
          ))}
        </div>
        <button onClick={() => setRunning(r => !r)} style={{
          padding: '6px 20px', borderRadius: 3, cursor: 'pointer',
          fontFamily: 'Share Tech Mono', fontSize: 12, letterSpacing: 1,
          background: running ? 'rgba(255,23,68,0.1)' : 'rgba(0,230,118,0.1)',
          border: `1px solid ${running ? '#ff1744' : '#00e676'}`,
          color: running ? '#ff1744' : '#00e676',
        }}>
          {running ? '■ STOP' : '▶ START'}
        </button>
        {running && (
          <span style={{ fontFamily: 'Share Tech Mono', fontSize: 11, color: '#00e676', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 7, height: 7, background: '#00e676', borderRadius: '50%', display: 'inline-block', animation: 'pulse 1s infinite' }} />
            LIVE — 1s refresh
          </span>
        )}
      </div>

      {/* Live Gauges */}
      {reading ? (
        <>
          <div style={{
            background: `${statusColor(reading.status)}11`,
            border: `1px solid ${statusColor(reading.status)}44`,
            borderRadius: 4, padding: 16, marginBottom: 16,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12
          }}>
            <div>
              <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2 }}>ML STATUS</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: statusColor(reading.status), fontFamily: 'Share Tech Mono', marginTop: 2 }}>
                {reading.status}
              </div>
              <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono' }}>
                confidence: {(reading.confidence * 100).toFixed(0)}% · {reading.method}
              </div>
            </div>

            {[
              { label: 'TEMP', value: reading.temperature, unit: '°C', warn: 60, bad: 80, color: '#ff6b35' },
              { label: 'CURRENT', value: reading.current, unit: 'A', warn: 7, bad: 10, color: '#ffab00' },
              { label: 'RPM', value: reading.rpm, unit: 'rpm', warn: 1680, bad: 200, color: '#00d4ff', invert: true },
              { label: 'VIBRATION', value: reading.vibration, unit: 'mm/s', warn: 4, bad: 6, color: '#ff1744' },
            ].map(({ label, value, unit, warn, bad, color, invert }) => {
              const s = invert
                ? (value < bad ? 'Bad' : value < warn ? 'Warning' : 'Good')
                : (value > bad ? 'Bad' : value > warn ? 'Warning' : 'Good')
              return (
                <div key={label} style={{ textAlign: 'center', minWidth: 100 }}>
                  <div style={{ fontSize: 10, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 26, fontWeight: 700, fontFamily: 'Share Tech Mono', color: statusColor(s) }}>{value}</div>
                  <div style={{ fontSize: 11, color: '#5a6478', fontFamily: 'Share Tech Mono' }}>{unit}</div>
                </div>
              )
            })}

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 4 }}>SCENARIO</div>
              <span className={`badge badge-${reading.scenario === 'normal' ? 'good' : reading.scenario === 'bearing' ? 'warning' : 'bad'}`}>
                {reading.scenario?.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Live Charts */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { title: 'Temperature (°C)', data: history.temp, color: '#ff6b35' },
              { title: 'Current (A)', data: history.current, color: '#ffab00' },
              { title: 'RPM', data: history.rpm, color: '#00d4ff' },
              { title: 'Vibration (mm/s)', data: history.vib, color: '#ff1744' },
            ].map(({ title, data, color }) => (
              <div key={title} style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 14 }}>
                <div style={{ fontSize: 10, color: '#5a6478', fontFamily: 'Share Tech Mono', letterSpacing: 2, marginBottom: 8 }}>
                  {title.toUpperCase()}
                </div>
                <LineChart labels={history.labels} datasets={[mkDs(title, data, color)]} height={150} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ background: '#111318', border: '1px solid #1e2530', borderRadius: 4, padding: 60, textAlign: 'center' }}>
          <div style={{ fontFamily: 'Share Tech Mono', color: '#5a6478', fontSize: 14, letterSpacing: 2 }}>
            {running ? 'FETCHING DATA...' : 'PRESS ▶ START TO BEGIN MONITORING'}
          </div>
        </div>
      )}
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
    </div>
  )
}
