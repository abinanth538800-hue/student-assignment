import React from 'react';
import './WeatherDetails.css';

function WeatherDetails({ weather, unit }) {
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const speedUnit = unit === 'metric' ? 'm/s' : 'mph';
  const windSpeed = unit === 'metric' 
    ? weather.wind.speed 
    : (weather.wind.speed * 2.237).toFixed(1);

  return (
    <div className="weather-details">
      <h3>Weather Details</h3>
      <div className="details-grid">
        <div className="detail-card">
          <span className="detail-icon">💧</span>
          <div className="detail-content">
            <p className="detail-label">Humidity</p>
            <p className="detail-value">{weather.main.humidity}%</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">💨</span>
          <div className="detail-content">
            <p className="detail-label">Wind Speed</p>
            <p className="detail-value">{windSpeed} {speedUnit}</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">🎯</span>
          <div className="detail-content">
            <p className="detail-label">Pressure</p>
            <p className="detail-value">{weather.main.pressure} hPa</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">👁️</span>
          <div className="detail-content">
            <p className="detail-label">Visibility</p>
            <p className="detail-value">{(weather.visibility / 1000).toFixed(1)} km</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">🌅</span>
          <div className="detail-content">
            <p className="detail-label">Sunrise</p>
            <p className="detail-value">{formatTime(weather.sys.sunrise)}</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">🌇</span>
          <div className="detail-content">
            <p className="detail-label">Sunset</p>
            <p className="detail-value">{formatTime(weather.sys.sunset)}</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">☁️</span>
          <div className="detail-content">
            <p className="detail-label">Cloudiness</p>
            <p className="detail-value">{weather.clouds.all}%</p>
          </div>
        </div>

        <div className="detail-card">
          <span className="detail-icon">🧭</span>
          <div className="detail-content">
            <p className="detail-label">Wind Direction</p>
            <p className="detail-value">{weather.wind.deg}°</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherDetails;
