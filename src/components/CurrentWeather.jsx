import React from 'react';
import './CurrentWeather.css';

function CurrentWeather({ weather, unit }) {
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

  const tempSymbol = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="current-weather">
      <div className="weather-emoji">
        {getWeatherEmoji(weather.weather[0].description)}
      </div>
      <div className="weather-info">
        <h2 className="city-name">{weather.name}, {weather.sys.country}</h2>
        <p className="weather-description">{weather.weather[0].main}</p>
        <p className="weather-detail">{weather.weather[0].description}</p>
      </div>
      <div className="temperature-section">
        <div className="temp-main">
          {Math.round(weather.main.temp)}{tempSymbol}
        </div>
        <div className="temp-details">
          <p>Feels like: {Math.round(weather.main.feels_like)}{tempSymbol}</p>
          <p>High: {Math.round(weather.main.temp_max)}{tempSymbol}</p>
          <p>Low: {Math.round(weather.main.temp_min)}{tempSymbol}</p>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
