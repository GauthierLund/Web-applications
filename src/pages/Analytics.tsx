import { useState } from 'react'
import { Header } from '../components/Header'
import '../styles/Analytics.css'

interface MetricCard {
  label: string
  value: string | number
  change: number
  icon: string
}

interface ChartData {
  label: string
  value: number
}

interface Notification {
  id: number
  message: string
  type: 'success' | 'warning' | 'info'
}

export function Analytics() {
  const [timeRange, setTimeRange] = useState('month')
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [dateRange, setDateRange] = useState({ start: '', end: '' })

  const addNotification = (message: string, type: 'success' | 'warning' | 'info' = 'info') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 4000)
  }

  // Dynamic metrics based on time range
  const getMetricsForRange = (range: string): MetricCard[] => {
    const metricsData: Record<string, MetricCard[]> = {
      day: [
        { label: 'Total Revenue', value: '$12,456', change: 5.2, icon: '💰' },
        { label: 'Active Users', value: '1,234', change: 3.1, icon: '👥' },
        { label: 'Conversion Rate', value: '3.92%', change: 1.5, icon: '📊' },
        { label: 'Avg Order Value', value: '$185.30', change: -0.8, icon: '🛒' },
      ],
      week: [
        { label: 'Total Revenue', value: '$78,234', change: 8.7, icon: '💰' },
        { label: 'Active Users', value: '5,678', change: 6.3, icon: '👥' },
        { label: 'Conversion Rate', value: '3.68%', change: -0.5, icon: '📊' },
        { label: 'Avg Order Value', value: '$215.60', change: 3.2, icon: '🛒' },
      ],
      month: [
        { label: 'Total Revenue', value: '$124,562', change: 12.5, icon: '💰' },
        { label: 'Active Users', value: '8,234', change: 8.2, icon: '👥' },
        { label: 'Conversion Rate', value: '3.47%', change: -2.1, icon: '📊' },
        { label: 'Avg Order Value', value: '$245.80', change: 5.7, icon: '🛒' },
      ],
      year: [
        { label: 'Total Revenue', value: '$1,456,782', change: 35.8, icon: '💰' },
        { label: 'Active Users', value: '78,432', change: 42.3, icon: '👥' },
        { label: 'Conversion Rate', value: '3.23%', change: -5.2, icon: '📊' },
        { label: 'Avg Order Value', value: '$256.40', change: 18.5, icon: '🛒' },
      ],
    }
    return metricsData[range] || metricsData['month']
  }

  // Dynamic traffic data based on time range
  const getTrafficData = (range: string): ChartData[] => {
    const trafficDataMap: Record<string, ChartData[]> = {
      day: [
        { label: '12am', value: 240 },
        { label: '4am', value: 139 },
        { label: '8am', value: 980 },
        { label: '12pm', value: 390 },
        { label: '4pm', value: 480 },
        { label: '8pm', value: 380 },
        { label: '11pm', value: 430 },
      ],
      week: [
        { label: 'Mon', value: 2400 },
        { label: 'Tue', value: 1398 },
        { label: 'Wed', value: 9800 },
        { label: 'Thu', value: 3908 },
        { label: 'Fri', value: 4800 },
        { label: 'Sat', value: 3800 },
        { label: 'Sun', value: 4300 },
      ],
      month: [
        { label: 'Week 1', value: 8400 },
        { label: 'Week 2', value: 9200 },
        { label: 'Week 3', value: 8900 },
        { label: 'Week 4', value: 10200 },
        { label: 'Week 5', value: 7800 },
      ],
      year: [
        { label: 'Jan', value: 45000 },
        { label: 'Feb', value: 52000 },
        { label: 'Mar', value: 48000 },
        { label: 'Apr', value: 61000 },
        { label: 'May', value: 55000 },
        { label: 'Jun', value: 67000 },
        { label: 'Jul', value: 72000 },
        { label: 'Aug', value: 68000 },
        { label: 'Sep', value: 71000 },
        { label: 'Oct', value: 75000 },
        { label: 'Nov', value: 68000 },
        { label: 'Dec', value: 82000 },
      ],
    }
    return trafficDataMap[range] || trafficDataMap['month']
  }

  const metrics = getMetricsForRange(timeRange)

  const exportToCSV = () => {
    const data = [
      ['Analytics Report', timeRange.toUpperCase()],
      [],
      ['Key Metrics'],
      ['Metric', 'Value', 'Change'],
      ...metrics.map(m => [m.label, m.value, `${m.change >= 0 ? '+' : ''}${m.change}%`]),
      [],
      ['Traffic Data'],
      ['Period', 'Value'],
      ...trafficData.map(t => [t.label, t.value]),
      [],
      ['Top Pages'],
      ['Page', 'Views', 'Bounce Rate'],
      ...topPages.map(p => [p.name, p.views, `${p.bounceRate}%`]),
      [],
      ['Device Breakdown'],
      ['Device', 'Users', 'Percentage'],
      ...deviceBreakdown.map(d => [d.device, d.users, `${d.percentage}%`])
    ]

    const csv = data.map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `analytics-report-${timeRange}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    addNotification('📥 Report exported successfully!', 'success')
  }

  const trafficData = getTrafficData(timeRange)

  const topPages = [
    { name: 'Home', views: 12543, bounceRate: 34.2 },
    { name: 'Products', views: 8932, bounceRate: 28.5 },
    { name: 'Blog', views: 6721, bounceRate: 45.8 },
    { name: 'Pricing', views: 5432, bounceRate: 22.1 },
    { name: 'Contact', views: 3421, bounceRate: 18.9 },
  ]

  const deviceBreakdown = [
    { device: 'Desktop', percentage: 62, users: 5100 },
    { device: 'Mobile', percentage: 28, users: 2304 },
    { device: 'Tablet', percentage: 10, users: 822 },
  ]

  return (
    <div className="analytics-page">
      <Header title="📈 Analytics Dashboard" subtitle="Real-time performance metrics and insights" />

      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map((notif) => (
          <div key={notif.id} className={`notification notification-${notif.type}`}>
            {notif.message}
          </div>
        ))}
      </div>

      <div className="container">
        {/* Top Controls */}
        <div className="analytics-controls">
          <div className="time-controls">
            <div className="time-buttons">
              {['day', 'week', 'month', 'year'].map((range) => (
                <button
                  key={range}
                  className={`time-btn ${timeRange === range ? 'active' : ''}`}
                  onClick={() => setTimeRange(range)}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>
          </div>
          
          <div className="control-actions">
            <button className="btn-action" onClick={exportToCSV}>
              📥 Export Report
            </button>
            <div className="date-range-inputs" style={{display: 'none'}}>
              <input 
                type="date" 
                value={dateRange.start} 
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                placeholder="Start date"
              />
              <input 
                type="date" 
                value={dateRange.end} 
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                placeholder="End date"
              />
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <section className="metrics-section">
          <h2>Key Metrics</h2>
          <div className="metrics-grid">
            {metrics.map((metric, idx) => (
              <div key={idx} className="metric-card">
                <div className="metric-header">
                  <span className="metric-icon">{metric.icon}</span>
                  <span className={`metric-change ${metric.change >= 0 ? 'positive' : 'negative'}`}>
                    {metric.change >= 0 ? '↑' : '↓'} {Math.abs(metric.change)}%
                  </span>
                </div>
                <div className="metric-label">{metric.label}</div>
                <div className="metric-value">{metric.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Traffic Chart */}
        <section className="chart-section">
          <div className="chart-card">
            <h3>{timeRange === 'day' ? 'Hourly' : timeRange === 'week' ? 'Daily' : timeRange === 'month' ? 'Weekly' : 'Monthly'} Traffic</h3>
            <div className="mini-chart">
              {trafficData.map((data, idx) => {
                const maxValue = Math.max(...trafficData.map((d) => d.value))
                const heightPercent = (data.value / maxValue) * 100
                return (
                  <div key={idx} className="chart-bar-container">
                    <div
                      className="chart-bar"
                      style={{ height: `${heightPercent}%` }}
                    >
                      <span className="bar-label">{data.value}</span>
                    </div>
                    <span className="bar-day">{data.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Two Column Layout */}
        <div className="analytics-grid">
          {/* Top Pages */}
          <section className="table-section">
            <h3>Top Pages</h3>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Views</th>
                    <th>Bounce Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {topPages.map((page, idx) => (
                    <tr key={idx}>
                      <td className="page-name">{page.name}</td>
                      <td className="page-views">{page.views.toLocaleString()}</td>
                      <td className="bounce-rate">{page.bounceRate}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Device Breakdown */}
          <section className="device-section">
            <h3>Device Breakdown</h3>
            <div className="device-list">
              {deviceBreakdown.map((device, idx) => (
                <div key={idx} className="device-item">
                  <div className="device-info">
                    <span className="device-name">{device.device}</span>
                    <span className="device-users">{device.users.toLocaleString()} users</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${device.percentage}%` }}></div>
                  </div>
                  <span className="device-percentage">{device.percentage}%</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Summary Stats */}
        <section className="summary-section">
          <div className="summary-card">
            <h4>Engagement Rate</h4>
            <p className="summary-value">62.4%</p>
            <p className="summary-change">+3.2% vs last period</p>
          </div>
          <div className="summary-card">
            <h4>Customer Retention</h4>
            <p className="summary-value">85.7%</p>
            <p className="summary-change">+1.8% vs last period</p>
          </div>
          <div className="summary-card">
            <h4>Avg Session Duration</h4>
            <p className="summary-value">4m 32s</p>
            <p className="summary-change">+45s vs last period</p>
          </div>
          <div className="summary-card">
            <h4>Revenue Per User</h4>
            <p className="summary-value">$15.12</p>
            <p className="summary-change">+2.4% vs last period</p>
          </div>
        </section>
      </div>
    </div>
  )
}
