import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import '../styles/WeatherRadar.css'

interface WeatherRadarProps {
  currentCity?: string
  latitude?: number
  longitude?: number
}

export function WeatherRadar({ currentCity = '', latitude = 20, longitude = 0 }: WeatherRadarProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Layer[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    // Only initialize map once
    if (!mapInstanceRef.current) {
      // Create map centered on world view
      const map = L.map(containerRef.current).setView([20, 0], 3)
      mapInstanceRef.current = map

      // Add base tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map)
    }

    // Clear previous markers
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    // Add location markers and circles if city is provided
    if (currentCity && latitude && longitude) {
      const map = mapInstanceRef.current!

      // Add location marker
      const marker = L.circleMarker([latitude, longitude], {
        radius: 10,
        color: '#6366f1',
        fillColor: '#6366f1',
        fillOpacity: 0.8,
        weight: 2,
      })
        .addTo(map)
        .bindPopup(`<strong>${currentCity}</strong><br>Weather Station`)
        .openPopup()

      markersRef.current.push(marker as L.Layer)

      // Add concentric circles for radar effect
      const distances = [30, 60, 90]
      distances.forEach((distance: number) => {
        const circle = L.circle([latitude, longitude], {
          radius: distance * 1000,
          color: '#6366f1',
          weight: 1.5,
          opacity: Math.max(0.1, 0.3 - (distances.indexOf(distance) * 0.08)),
          fill: false,
        }).addTo(map)
        markersRef.current.push(circle as L.Layer)
      })

      // Fly to location
      map.flyTo([latitude, longitude], 10)
    }

    return () => {
      // Don't destroy to avoid reinit issues
    }
  }, [latitude, longitude, currentCity])

  return (
    <div className="weather-radar-wrapper">
      <div className="radar-header">
        <h3>Weather Radar</h3>
        <p className="radar-location">{currentCity}</p>
      </div>
      <div ref={containerRef} className="weather-radar-container" style={{ minHeight: '450px' }} />
      <div className="radar-legend">
        <div className="legend-item">
          <span className="legend-color" style={{ background: '#6366f1' }}></span>
          <span>Station</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ background: 'rgba(99, 102, 241, 0.1)' }}></span>
          <span>Coverage</span>
        </div>
      </div>
    </div>
  )
}
