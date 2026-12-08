# ☀️ Weather App

A simple, responsive weather app built with **HTML, CSS and vanilla JavaScript**.
Type a city name and instantly see the current weather, powered by the free
[Open-Meteo API](https://open-meteo.com/) (no API key needed).

## ✨ Features

- 🔍 Search weather by city name (button click or Enter key)
- 🌡️ Shows temperature, weather condition, humidity and wind speed
- ⏳ Loading, success and error states
- ⚠️ Handles empty input and cities that are not found
- 📱 Responsive design that works on phones and desktops

## 🛠️ Built With

- **HTML5**: page structure
- **CSS3**: Flexbox, CSS variables, responsive layout
- **JavaScript (ES6+)**: DOM manipulation, `fetch`, `async/await`, `try/catch`
- **Open-Meteo Geocoding API**: converts a city name to coordinates
- **Open-Meteo Forecast API**: provides the current weather

## 🚀 How to Run

1. Clone this repository:
   ```bash
   git clone https://github.com/ishita126jain/WeatherApp.git
   ```
2. Open the project folder:
   ```bash
   cd WeatherApp
   ```
3. Open `index.html` in your browser (just double-click it).

No installation or API key required.

## 📁 Project Structure

```
weather-app/
├── index.html   # page structure
├── style.css    # styling
└── script.js    # app logic and API calls
```

## 🧠 What I Learned

- Fetching data from APIs with `fetch` and `async/await`
- Chaining two API calls (city name → coordinates → weather)
- Updating the page dynamically with the DOM
- Handling loading and error states
- Building responsive layouts with Flexbox and media queries

## 🔮 Future Improvements

- [ ] 5-day forecast
- [ ] Change background based on weather
- [ ] Switch between °C and °F
- [ ] Remember the last searched city
- [ ] Rewrite in React and TypeScript

## 📸 Screenshot

<img width="967" height="900" alt="image" src="https://github.com/user-attachments/assets/f74e4c9f-570b-458f-b571-7833f2e2200f" />


## 🙏 Credits

Weather data by [Open-Meteo](https://open-meteo.com/).
