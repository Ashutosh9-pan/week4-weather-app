# WeatherNow 🌤️

### 🌐 Live Demo

https://week4-weather-app-theta.vercel.app/

WeatherNow is a responsive weather web application built using HTML, CSS, and JavaScript. It fetches real-time weather information from the OpenWeather API and provides current weather conditions, upcoming forecasts, a 5-day forecast, city autocomplete, favorite cities, geolocation, and temperature unit conversion.

## Features

- Real-time current weather information
- City search
- City autocomplete suggestions
- Current location weather using Geolocation API
- Current temperature and feels-like temperature
- Daily high and low temperature
- Weather condition and description
- Humidity
- Wind speed and direction
- Atmospheric pressure
- Visibility
- Last updated time
- Upcoming forecast in 3-hour intervals
- 5-day weather forecast
- Celsius and Fahrenheit conversion
- Favorite cities using localStorage
- Weather API response caching
- Loading and error states
- Responsive design for desktop, tablet, and mobile

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- OpenWeather API
- Browser Geolocation API
- LocalStorage

## Project Structure

```text
week4-weather-app/
│
├── css/
│   ├── responsive.css
│   ├── style.css
│   └── weather-icons.css
│
├── js/
│   ├── app.js
│   ├── config.example.js
│   ├── config.js          # Local only - ignored by Git
│   └── weatherService.js
│
├── screenshots/
│   ├── 01-home-page.png
│   ├── 02-current-weather.png
│   ├── 03-forecast.png
│   └── 04-favorites.png
│
├── .gitignore
├── index.html
└── README.md
```

## Setup Instructions

1. Clone or download this repository.

2. Create a file named:

```text
js/config.js
```

3. Add your OpenWeather API key:

```javascript
window.WEATHER_API_KEY = "YOUR_OPENWEATHER_API_KEY";
```

4. Open the project using VS Code.

5. Run `index.html` using Live Server or another local web server.

6. Search for a city or use the location button to view weather information.

> `config.js` is excluded through `.gitignore` to prevent the local API key from being committed to the repository.

## Screenshots

### Home Page

![WeatherNow Home Page](screenshots/01-home-page.png)

### Current Weather

![Current Weather](screenshots/02-current-weather.png)

### Upcoming & 5-Day Forecast

![Weather Forecast](screenshots/03-forecast.png)

### Favorite Cities

![Favorite Cities](screenshots/04-favorites.png)

## How It Works

WeatherNow communicates with OpenWeather services using the JavaScript Fetch API.

The application retrieves current weather data and forecast information based on either a searched city or the user's coordinates.

Weather responses are temporarily cached in localStorage to reduce unnecessary API requests. Favorite cities are also stored locally so they remain available after refreshing the browser.

The application processes forecast data to display upcoming weather intervals and a simplified 5-day forecast.

## Error Handling

WeatherNow handles common errors such as:

- Empty city searches
- Invalid or unavailable city names
- API request failures
- Missing API configuration
- Location permission denial
- Unsupported geolocation

Loading and error states provide clear feedback while weather information is being requested.

## Responsive Design

The interface adapts to:

- Desktop
- Tablet
- Mobile

Responsive styles are maintained separately in `css/responsive.css`.

## API

Weather data is provided by OpenWeather.

The application uses OpenWeather services for:

- Current weather data
- 5-day / 3-hour forecast data
- City geocoding and autocomplete

## Author

Ashutosh Panwar