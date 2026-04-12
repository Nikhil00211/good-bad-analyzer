import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { getMachines, getRealtime } from '../services/api'

const SimulationContext = createContext(null)

const MAX_HISTORY = 60

export function SimulationProvider({ children }) {
  const [machines, setMachines] = useState([])
  const [readings, setReadings] = useState({})      // { machineId: latestReading }
  const [histories, setHistories] = useState({})    // { machineId: [readings...] }
  const [running, setRunning] = useState(false)
  const [alerts, setAlerts] = useState([])          // live alerts from simulation
  const intervalRef = useRef(null)
  const machinesRef = useRef([])

  // Load machines once on mount
  useEffect(() => {
    getMachines()
      .then(r => {
        const ms = r.data.data
        setMachines(ms)
        machinesRef.current = ms
        // Init histories
        const h = {}
        ms.forEach(m => { h[m.id] = [] })
        setHistories(h)
      })
      .catch(() => {})
  }, [])

  const fetchAll = useCallback(() => {
    const ms = machinesRef.current
    if (!ms.length) return
    ms.forEach(m => {
      getRealtime(m.id)
        .then(r => {
          const reading = r.data.data
          setReadings(prev => ({ ...prev, [m.id]: reading }))
          setHistories(prev => {
            const old = prev[m.id] || []
            return {
              ...prev,
              [m.id]: [...old, reading].slice(-MAX_HISTORY),
            }
          })
          // Add live alert if status is Bad or Warning
          if (reading.status === 'Bad' || reading.status === 'Warning') {
            setAlerts(prev => {
              const alert = {
                id: Date.now() + m.id,
                machineId: m.id,
                machineName: m.name,
                status: reading.status,
                reason: reading.reason,
                warning: reading.prediction_warning,
                timestamp: reading.timestamp,
              }
              return [alert, ...prev].slice(0, 50)
            })
          }
        })
        .catch(() => {})
    })
  }, [])

  useEffect(() => {
    if (running) {
      fetchAll()
      intervalRef.current = setInterval(fetchAll, 2000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, fetchAll])

  const refreshMachines = useCallback(() => {
    getMachines().then(r => {
      const ms = r.data.data
      setMachines(ms)
      machinesRef.current = ms
      setHistories(prev => {
        const h = { ...prev }
        ms.forEach(m => { if (!h[m.id]) h[m.id] = [] })
        return h
      })
    }).catch(() => {})
  }, [])

  const value = {
    machines,
    readings,
    histories,
    running,
    setRunning,
    alerts,
    refreshMachines,
  }

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  )
}

export function useSimulation() {
  const ctx = useContext(SimulationContext)
  if (!ctx) throw new Error('useSimulation must be used inside SimulationProvider')
  return ctx
}
