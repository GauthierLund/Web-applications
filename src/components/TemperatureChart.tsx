import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import '../styles/TemperatureChart.css'

interface TemperatureChartProps {
  forecast: Array<{
    day: string
    high: number
    low: number
  }>
}

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

export function TemperatureChart({ forecast }: TemperatureChartProps) {
  const labels = forecast.map((day) => day.day)
  const highTemps = forecast.map((day) => day.high)
  const lowTemps = forecast.map((day) => day.low)

  const data = {
    labels,
    datasets: [
      {
        label: 'High Temperature',
        data: highTemps,
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        borderWidth: 2.5,
      },
      {
        label: 'Low Temperature',
        data: lowTemps,
        borderColor: '#0ea5e9',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#0ea5e9',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        borderWidth: 2.5,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          font: {
            size: 12,
            weight: 700 as any,
          },
          color: '#1e293b',
          padding: 15,
          usePointStyle: true,
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.9)',
        padding: 12,
        titleFont: { size: 13, weight: 700 as any },
        bodyFont: { size: 12 },
        borderColor: '#6366f1',
        borderWidth: 1,
        corners: 8,
        callbacks: {
          label: function (context: any) {
            return `${context.dataset.label}: ${context.parsed.y}°C`
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: Math.min(...lowTemps) - 5,
        max: Math.max(...highTemps) + 5,
        ticks: {
          color: '#64748b',
          font: { size: 11 },
          callback: function (value: any) {
            return value + '°C'
          },
        },
        grid: {
          color: 'rgba(226, 232, 240, 0.5)',
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: '#64748b',
          font: { size: 11, weight: 500 as any },
        },
        grid: {
          display: false,
          drawBorder: false,
        },
      },
    },
  } as any

  return (
    <div className="temperature-chart-wrapper">
      <div className="chart-header">
        <h3>📊 Temperature Forecast</h3>
      </div>
      <div className="chart-container">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}
