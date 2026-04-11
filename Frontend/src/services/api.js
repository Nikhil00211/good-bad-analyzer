import axios from 'axios'

const BASE = 'http://localhost:8000'
const api = axios.create({ baseURL: BASE })

export const getMachines    = ()     => api.get('/machines')
export const getMachine     = (id)   => api.get(`/machine/${id}`)
export const getSensor      = (id)   => api.get(`/sensor/${id}`)
export const getRealtime    = (id)   => api.get(`/realtime/${id}`)
export const getAlerts      = ()     => api.get('/alerts')
export const getMachineAlerts = (id) => api.get(`/alerts/machine/${id}`)
export const getAnalytics   = ()     => api.get('/analytics')
export const getMachineAnalytics = (id) => api.get(`/analytics/machine/${id}`)
export const acknowledgeAlert = (id) => api.post(`/alerts/${id}/acknowledge`)

export default api
