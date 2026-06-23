import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { getCurrentWeather, getForecast } from './services/weatherService';

function App() {
  const [city, setCity] = useState('London');
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric'); // metric for Celsius, imperial for Fahrenheit

  useEffect(() => {
    fetchWeatherData(city);
  }, []);

  const fetchWeatherData = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await getCurrentWeather(cityName, unit);
      const forecastData = await getForecast(cityName, unit);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setCity(cityName);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchCity) => {
    if (searchCity.trim()) {
      fetchWeatherData(searchCity);
    }
  };

  const toggleUnit = () => {
    const newUnit = unit === 'metric' ? 'imperial' : 'metric';
    setUnit(newUnit);
    if (currentWeather) {
      fetchWeatherData(city);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>🌤️ Weather Dashboard</h1>
          <button className="unit-toggle" onClick={toggleUnit}>
            °{unit === 'metric' ? 'F' : 'C'}
          </button>
        </header>

        <SearchBar onSearch={handleSearch} />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && currentWeather && (
          <>
            <CurrentWeather
              weather={currentWeather}
              unit={unit}
            />
            <WeatherDetails
              weather={currentWeather}
              unit={unit}
            />
            {forecast && <Forecast forecast={forecast} unit={unit} />}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
