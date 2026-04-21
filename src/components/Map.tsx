import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import '../styles/Map.css'

interface MapProps {
  currentCity?: string
  onCitySelect?: (city: string) => void
}

interface CityLocation {
  name: string
  lat: number
  lng: number
  temperature: number
  humidity?: number
  windSpeed?: number
  condition?: string
  region?: string
}

export function Map({ currentCity = 'New York', onCitySelect }: MapProps) {
  const mapRef = useRef<L.Map | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<Record<string, L.Marker>>({})
  const [searchCity, setSearchCity] = useState('')

  const cities: CityLocation[] = [
    { name: 'New York', lat: 40.7128, lng: -74.006, temperature: 22, humidity: 65, windSpeed: 12, condition: 'Partly Cloudy', region: 'USA' },
    { name: 'Los Angeles', lat: 34.0522, lng: -118.2437, temperature: 25, humidity: 55, windSpeed: 8, condition: 'Sunny', region: 'USA' },
    { name: 'San Francisco', lat: 37.7749, lng: -122.4194, temperature: 20, humidity: 70, windSpeed: 10, condition: 'Foggy', region: 'USA' },
    { name: 'Chicago', lat: 41.8781, lng: -87.6298, temperature: 18, humidity: 60, windSpeed: 15, condition: 'Cloudy', region: 'USA' },
    { name: 'Miami', lat: 25.7617, lng: -80.1918, temperature: 28, humidity: 75, windSpeed: 14, condition: 'Sunny', region: 'USA' },
    { name: 'London', lat: 51.5074, lng: -0.1278, temperature: 15, humidity: 72, windSpeed: 11, condition: 'Rainy', region: 'UK' },
    { name: 'Paris', lat: 48.8566, lng: 2.3522, temperature: 18, humidity: 65, windSpeed: 9, condition: 'Partly Cloudy', region: 'France' },
    { name: 'Berlin', lat: 52.52, lng: 13.405, temperature: 16, humidity: 68, windSpeed: 12, condition: 'Cloudy', region: 'Germany' },
    { name: 'Tokyo', lat: 35.6762, lng: 139.6503, temperature: 24, humidity: 60, windSpeed: 7, condition: 'Clear', region: 'Japan' },
    { name: 'Singapore', lat: 1.3521, lng: 103.8198, temperature: 30, humidity: 80, windSpeed: 6, condition: 'Hot', region: 'Singapore' },
    { name: 'Sydney', lat: -33.8688, lng: 151.2093, temperature: 27, humidity: 65, windSpeed: 13, condition: 'Sunny', region: 'Australia' },
    { name: 'Dubai', lat: 25.2048, lng: 55.2708, temperature: 35, humidity: 45, windSpeed: 8, condition: 'Very Hot', region: 'UAE' },
    { name: 'Bangkok', lat: 13.7563, lng: 100.5018, temperature: 32, humidity: 75, windSpeed: 5, condition: 'Tropical', region: 'Thailand' },
    { name: 'Toronto', lat: 43.6629, lng: -79.3957, temperature: 17, humidity: 62, windSpeed: 11, condition: 'Partly Cloudy', region: 'Canada' },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777, temperature: 29, humidity: 70, windSpeed: 10, condition: 'Humid', region: 'India' },
  ]

  // Get color based on temperature
  const getTempColor = (temp: number): string => {
    if (temp < 0) return '#3b82f6' // Blue - Freezing
    if (temp < 10) return '#06b6d4' // Cyan - Cold
    if (temp < 15) return '#10b981' // Green - Cool
    if (temp < 20) return '#eab308' // Yellow - Mild
    if (temp < 25) return '#f97316' // Orange - Warm
    return '#ef4444' // Red - Hot
  }

  // Get weather icon based on condition
  const getWeatherIcon = (condition?: string): string => {
    if (!condition) return '🌍'
    if (condition.includes('Sunny') || condition.includes('Clear')) return '☀️'
    if (condition.includes('Cloudy')) return '☁️'
    if (condition.includes('Rainy')) return '🌧️'
    if (condition.includes('Foggy')) return '🌫️'
    if (condition.includes('Hot') || condition.includes('Tropical') || condition.includes('Humid')) return '🔥'
    return '🌍'
  }

  // Filter cities based on search
  const filteredCities = searchCity
    ? cities.filter((c) => c.name.toLowerCase().includes(searchCity.toLowerCase()))
    : cities

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current).setView([20, 0], 2)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Add city markers
  useEffect(() => {
    if (!mapRef.current) return

    // Clear existing markers
    Object.values(markersRef.current).forEach((marker) => {
      mapRef.current?.removeLayer(marker)
    })
    markersRef.current = {}

    // Add new markers
    filteredCities.forEach((city) => {
      const isCurrentCity = city.name === currentCity
      const tempColor = getTempColor(city.temperature)
      const weatherIcon = getWeatherIcon(city.condition)
      
      const html = `
        <div class="city-marker ${isCurrentCity ? 'active' : ''}" style="border-color: ${tempColor}; background: linear-gradient(135deg, ${tempColor}, ${tempColor}88)">
          <div class="marker-dot" style="background: ${tempColor}"></div>
          <div class="marker-label">${city.name}</div>
          <div class="marker-temp">${city.temperature}°C</div>
          <div class="marker-weather">${weatherIcon}</div>
        </div>
      `

      const marker = L.marker([city.lat, city.lng], {
        icon: L.divIcon({
          html,
          className: 'custom-marker',
          iconSize: [110, 85],
          iconAnchor: [55, 85],
          popupAnchor: [0, -85],
        }),
      }).addTo(mapRef.current!)

      // Add popup with more info
      const popupContent = `
        <div class="map-popup">
          <div class="popup-header">${city.name}, ${city.region}</div>
          <div class="popup-info">
            <div class="popup-row">
              <span class="popup-label">Temperature:</span>
              <span class="popup-value">${city.temperature}°C</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">Condition:</span>
              <span class="popup-value">${city.condition || 'N/A'}</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">Humidity:</span>
              <span class="popup-value">${city.humidity || 'N/A'}%</span>
            </div>
            <div class="popup-row">
              <span class="popup-label">Wind:</span>
              <span class="popup-value">${city.windSpeed || 'N/A'} km/h</span>
            </div>
          </div>
        </div>
      `
      marker.bindPopup(popupContent)

      marker.on('click', () => {
        if (onCitySelect) {
          onCitySelect(city.name)
        }
      })

      markersRef.current[city.name] = marker
    })
  }, [filteredCities, currentCity, onCitySelect])

  // Center map on current city
  useEffect(() => {
    if (!mapRef.current) return

    const city = filteredCities.find((c) => c.name === currentCity)
    if (city) {
      mapRef.current.setView([city.lat, city.lng], 4)
    }
  }, [currentCity, filteredCities])

  return (
    <div className="map-container">
      <div className="map-search">
        <input
          type="text"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          placeholder="Search cities..."
          className="map-search-input"
        />
        {searchCity && (
          <button onClick={() => setSearchCity('')} className="map-search-clear">✕</button>
        )}
      </div>
      <div ref={containerRef} className="leaflet-map"></div>
      <div className="map-stats">
        <div className="stat-item">
          <span className="stat-label">Cities</span>
          <span className="stat-value">{filteredCities.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg Temp</span>
          <span className="stat-value">{Math.round(filteredCities.reduce((a, c) => a + c.temperature, 0) / filteredCities.length)}°C</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Hottest</span>
          <span className="stat-value">{Math.max(...filteredCities.map(c => c.temperature))}°C</span>
        </div>
      </div>
      <div className="map-legend">
        <div className="legend-title">Temperature Scale</div>
        <div className="temperature-scale">
          <div className="temp-bar" style={{ background: '#3b82f6' }}><span>&lt;0°</span></div>
          <div className="temp-bar" style={{ background: '#06b6d4' }}><span>0-10°</span></div>
          <div className="temp-bar" style={{ background: '#10b981' }}><span>10-15°</span></div>
          <div className="temp-bar" style={{ background: '#eab308' }}><span>15-20°</span></div>
          <div className="temp-bar" style={{ background: '#f97316' }}><span>20-25°</span></div>
          <div className="temp-bar" style={{ background: '#ef4444' }}><span>&gt;25°</span></div>
        </div>
        <div className="legend-hint">Click markers to view weather • Hover for details</div>
      </div>
    </div>
  )
}
