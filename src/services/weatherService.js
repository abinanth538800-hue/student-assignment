import axios from 'axios';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getCurrentWeather = async (city, unit = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: unit,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error(`City "${city}" not found. Please try another search.`);
    }
    throw new Error('Failed to fetch weather data. Please check your API key.');
  }
};

export const getForecast = async (city, unit = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: API_KEY,
        units: unit,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch forecast data.');
  }
};

export const getWeatherByCoords = async (lat, lon, unit = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: unit,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch weather data.');
  }
};
