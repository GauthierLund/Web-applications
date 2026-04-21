import { useState } from 'react'
import { Header } from '../components/Header'
import { WeatherRadar } from '../components/WeatherRadar'
import { TemperatureChart } from '../components/TemperatureChart'
import '../styles/Weather.css'

interface WeatherData {
  city: string
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  icon: string
  feelsLike?: number
  uvIndex?: number
  visibility?: number
  pressure?: number
}

interface ForecastDay {
  day: string
  date: string
  high: number
  low: number
  condition: string
  icon: string
  precipitation: number
}

export function Weather() {
  const [city, setCity] = useState('San Francisco')
  const [search, setSearch] = useState('')

  // Pre-defined cities
  const predefinedCities: Record<string, WeatherData> = {
    'San Francisco': {
      city: 'San Francisco',
      temperature: 20,
      condition: 'Sunny',
      humidity: 55,
      windSpeed: 8,
      icon: '☀️',
      feelsLike: 19,
      uvIndex: 7,
      visibility: 16,
      pressure: 1015,
    },
    London: {
      city: 'London',
      temperature: 15,
      condition: 'Rainy',
      humidity: 78,
      windSpeed: 15,
      icon: '🌧️',
      feelsLike: 13,
      uvIndex: 2,
      visibility: 5,
      pressure: 1008,
    },
    Tokyo: {
      city: 'Tokyo',
      temperature: 24,
      condition: 'Clear',
      humidity: 70,
      windSpeed: 10,
      icon: '🌙',
      feelsLike: 23,
      uvIndex: 6,
      visibility: 15,
      pressure: 1012,
    },
    Sydney: {
      city: 'Sydney',
      temperature: 27,
      condition: 'Sunny',
      humidity: 45,
      windSpeed: 20,
      icon: '☀️',
      feelsLike: 25,
      uvIndex: 8,
      visibility: 20,
      pressure: 1018,
    },
  }

  // City coordinates for map
  const cityCoordinates: Record<string, { lat: number; lng: number }> = {
    'San Francisco': { lat: 37.7749, lng: -122.4194 },
    London: { lat: 51.5074, lng: -0.1278 },
    Tokyo: { lat: 35.6762, lng: 139.6503 },
    Sydney: { lat: -33.8688, lng: 151.2093 },
  }

  // Generate mock weather for any city
  const generateWeatherForCity = (cityName: string): WeatherData => {
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Clear', 'Overcast']
    const icons = ['☀️', '⛅', '🌧️', '🌙', '❄️', '🌩️']
    const conditionIndex = cityName.charCodeAt(0) % conditions.length
    const iconIndex = cityName.charCodeAt(1) % icons.length
    const temp = 5 + (cityName.charCodeAt(0) % 30)
    
    return {
      city: cityName,
      temperature: temp,
      condition: conditions[conditionIndex],
      humidity: 40 + (cityName.charCodeAt(2) % 50),
      windSpeed: 5 + (cityName.charCodeAt(3) % 25),
      icon: icons[iconIndex],
      feelsLike: temp - 2,
      uvIndex: 2 + (cityName.charCodeAt(0) % 8),
      visibility: 5 + (cityName.charCodeAt(4) % 16),
      pressure: 1005 + (cityName.charCodeAt(5) % 20),
    }
  }

  // Generate 5-day forecast
  const generateForecast = (cityName: string): ForecastDay[] => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Clear', 'Overcast']
    const icons = ['☀️', '⛅', '🌧️', '🌙', '❄️', '🌩️']
    const baseTemp = 5 + (cityName.charCodeAt(0) % 30)

    return days.map((day, idx) => {
      const conditionIdx = (cityName.charCodeAt(0) + idx) % conditions.length
      const iconIdx = (cityName.charCodeAt(1) + idx) % icons.length
      const tempVariation = (idx * 2) - 4
      
      return {
        day,
        date: `Apr ${21 + idx}`,
        high: baseTemp + tempVariation + 3,
        low: baseTemp + tempVariation - 5,
        condition: conditions[conditionIdx],
        icon: icons[iconIdx],
        precipitation: (cityName.charCodeAt(idx) % 100),
      }
    })
  }

  const currentWeather = predefinedCities[city] || generateWeatherForCity(city)
  const forecast = generateForecast(city)

  const handleSearch = () => {
    if (search.trim()) {
      const searchKey = search
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
      setCity(searchKey)
      setSearch('')
    }
  }

  return (
    <div className="weather-page">
      <Header title="🌤️ Weather Dashboard" subtitle="Real-time weather information for any location" />

      <div className="container">
        <div className="weather-search">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search city or location..."
            className="weather-input"
          />
          <button onClick={handleSearch} className="button">
            Search
          </button>
        </div>

        <div className="dashboard-grid">
          <div className="weather-featured">
            <div className="weather-card">
              <div className="weather-icon">{currentWeather.icon}</div>
              <div className="weather-info">
                <h2>{currentWeather.city}</h2>
                <p className="temperature">{currentWeather.temperature}°C</p>
                <p className="condition">{currentWeather.condition}</p>
              </div>
            </div>
          </div>

          <div className="dashboard-content">
            <div className="map-container">
              <WeatherRadar 
                currentCity={city} 
                latitude={cityCoordinates[city]?.lat}
                longitude={cityCoordinates[city]?.lng}
              />
            </div>

            <div className="details-container">
              <div className="detail-card">
                <span className="detail-label">Feels Like</span>
                <span className="detail-value">{currentWeather.feelsLike}°C</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{currentWeather.humidity}%</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Wind Speed</span>
                <span className="detail-value">{currentWeather.windSpeed} km/h</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">UV Index</span>
                <span className="detail-value">{currentWeather.uvIndex}</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Visibility</span>
                <span className="detail-value">{currentWeather.visibility} km</span>
              </div>
              <div className="detail-card">
                <span className="detail-label">Pressure</span>
                <span className="detail-value">{currentWeather.pressure} mb</span>
              </div>
            </div>
          </div>
        </div>

        <div className="weather-cities">
          <h3>📍 Popular Cities</h3>
          <div className="cities-grid">
            {Object.values(predefinedCities).map((weather) => (
              <button
                key={weather.city}
                className={`city-btn ${city === weather.city ? 'active' : ''}`}
                onClick={() => setCity(weather.city)}
              >
                <span className="city-icon">{weather.icon}</span>
                <span className="city-name">{weather.city}</span>
                <span className="city-temp">{weather.temperature}°C</span>
              </button>
            ))}
          </div>
        </div>

        <TemperatureChart forecast={forecast} />

        <div className="forecast-section">
          <h3>📅 5-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.map((day, idx) => (
              <div key={idx} className="forecast-card">
                <div className="forecast-day">{day.day}</div>
                <div className="forecast-date">{day.date}</div>
                <div className="forecast-icon">{day.icon}</div>
                <div className="forecast-condition">{day.condition}</div>
                <div className="forecast-temps">
                  <span className="forecast-high">{day.high}°</span>
                  <span className="forecast-low">{day.low}°</span>
                </div>
                <div className="forecast-precipitation">💧 {day.precipitation}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
