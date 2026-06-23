# Weather Dashboard

A React-based weather dashboard application that fetches real-time weather data from OpenWeatherMap API.

## Features
- 🌍 Search weather by city name
- 📍 Get current weather conditions
- 🌡️ Display temperature, humidity, wind speed
- 👁️ Check visibility and pressure
- 🌅 View sunrise and sunset times
- 📅 5-day weather forecast
- 🎨 Beautiful gradient UI with weather icons
- 📱 Fully responsive design
- ⚡ Real-time API integration

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenWeatherMap API key (free tier available)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/abinanth538800-hue/student-assignment.git
cd student-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key
```

4. Get your free API key:
   - Visit: https://openweathermap.org/api
   - Sign up for a free account
   - Get your API key from the dashboard
   - Add it to the `.env` file

5. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
  ├── App.jsx                    # Main app component
  ├── App.css                    # App styling
  ├── index.js                   # Entry point
  ├── index.css                  # Global styles
  ├── services/
  │   └── weatherService.js      # API calls to OpenWeatherMap
  └── components/
      ├── SearchBar.jsx          # City search component
      ├── CurrentWeather.jsx     # Current weather display
      ├── WeatherDetails.jsx     # Weather details (humidity, wind, etc)
      ├── Forecast.jsx           # 5-day forecast
      ├── LoadingSpinner.jsx     # Loading indicator
      └── ErrorMessage.jsx       # Error handling

public/
  └── index.html                 # HTML template
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs tests

## API Used

[OpenWeatherMap API](https://openweathermap.org/api)
- Current Weather Data
- 5-Day Forecast
- Free tier with up to 1000 calls per day

## Usage

1. **Search for a city**: Type a city name in the search bar and press Enter or click the search button
2. **View current weather**: See real-time temperature, conditions, and weather icon
3. **Check details**: View humidity, wind speed, pressure, visibility, and sunrise/sunset times
4. **See forecast**: View the 5-day weather forecast with daily highs and lows

## Features in Detail

### Current Weather
- Temperature in Celsius and Fahrenheit
- Weather conditions (Sunny, Rainy, Cloudy, etc)
- Weather icons representing conditions
- Feels-like temperature

### Weather Details
- Humidity percentage
- Wind speed (m/s and km/h)
- Atmospheric pressure
- Visibility
- Sunrise and sunset times
- UV index

### 5-Day Forecast
- Daily weather predictions
- High and low temperatures
- Weather conditions
- Weather icons

## Error Handling

- City not found messages
- API error handling
- Network error handling
- Loading states

## Future Enhancements

- Temperature unit toggle (Celsius/Fahrenheit)
- Multiple city comparison
- Weather alerts
- Historical weather data
- Map integration
- Geolocation auto-detect
- Weather charts and graphs
- Local storage for favorite cities

## License
MIT

## Support

For issues and questions:
- Check the OpenWeatherMap API documentation
- Ensure your API key is correctly added to the `.env` file
- Verify your API key has the correct permissions
