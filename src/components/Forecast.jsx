import React from 'react';
import './Forecast.css';

function Forecast({ forecast, unit }) {
  const getWeatherEmoji = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('clear') || desc.includes('sunny')) return '☀️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('thunderstorm')) return '⛈️';
    if (desc.includes('mist') || desc.includes('fog')) return '🌫️';
    return '🌤️';
  };

  // Get forecast for every 24 hours (indices 0, 8, 16, 24, 32)
  const dailyForecasts = forecast.list.filter((_, index) => index % 8 === 0).slice(0, 5);
  const tempSymbol = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {dailyForecasts.map((day, index) => (
          <div key={index} className="forecast-card">
            <p className="forecast-date">
              {new Date(day.dt * 1000).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </p>
            <div className="forecast-emoji">
              {getWeatherEmoji(day.weather[0].description)}
            </div>
            <p className="forecast-condition">{day.weather[0].main}</p>
            <div className="forecast-temps">
              <span className="temp-high">{Math.round(day.main.temp_max)}{tempSymbol}</span>
              <span className="temp-low">{Math.round(day.main.temp_min)}{tempSymbol}</span>
            </div>
            <p className="forecast-humidity">💧 {day.main.humidity}%</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;
