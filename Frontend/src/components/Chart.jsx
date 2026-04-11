import React from 'react'
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
)

const baseOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: '#5a6478', font: { family: 'Share Tech Mono', size: 11 } } },
    tooltip: {
      backgroundColor: '#181c23',
      borderColor: '#1e2530',
      borderWidth: 1,
      titleColor: '#00d4ff',
      bodyColor: '#e0e6f0',
      titleFont: { family: 'Share Tech Mono' },
      bodyFont: { family: 'Share Tech Mono', size: 12 },
    }
  },
  scales: {
    x: {
      ticks: { color: '#5a6478', font: { family: 'Share Tech Mono', size: 10 }, maxTicksLimit: 10 },
      grid: { color: '#1a1f2a' },
    },
    y: {
      ticks: { color: '#5a6478', font: { family: 'Share Tech Mono', size: 10 } },
      grid: { color: '#1a1f2a' },
    }
  }
}

export function LineChart({ labels, datasets, height = 200, title }) {
  return (
    <div style={{ height }}>
      <Line
        data={{ labels, datasets }}
        options={{
          ...baseOpts,
          plugins: {
            ...baseOpts.plugins,
            title: title ? { display: true, text: title, color: '#5a6478', font: { family: 'Share Tech Mono', size: 11 } } : { display: false }
          }
        }}
      />
    </div>
  )
}

export function BarChart({ labels, datasets, height = 200 }) {
  return (
    <div style={{ height }}>
      <Bar data={{ labels, datasets }} options={baseOpts} />
    </div>
  )
}

export function DonutChart({ labels, data, colors, height = 200 }) {
  return (
    <div style={{ height }}>
      <Doughnut
        data={{
          labels,
          datasets: [{
            data,
            backgroundColor: colors || ['rgba(0,230,118,0.7)', 'rgba(255,171,0,0.7)', 'rgba(255,23,68,0.7)'],
            borderColor: ['#00e676', '#ffab00', '#ff1744'],
            borderWidth: 1,
          }]
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: '#5a6478', font: { family: 'Share Tech Mono', size: 11 }, padding: 14 } },
            tooltip: baseOpts.plugins.tooltip,
          },
          cutout: '65%',
        }}
      />
    </div>
  )
}
