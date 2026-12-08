// 1. Find the elements
const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const status = document.querySelector("#status");
const result = document.querySelector("#result");

const cityName = document.querySelector("#cityName");
const icon = document.querySelector("#icon");
const temp = document.querySelector("#temp");
const description = document.querySelector("#description");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

// 2. A function that turns a weather code into words and an emoji
function describeWeather(code) {
  if (code === 0) return { text: "Clear sky", emoji: "☀️" };
  if (code <= 3) return { text: "Partly cloudy", emoji: "⛅" };
  if (code === 45 || code === 48) return { text: "Foggy", emoji: "🌫️" };
  if (code >= 51 && code <= 57) return { text: "Drizzle", emoji: "🌦️" };
  if (code >= 61 && code <= 67) return { text: "Rain", emoji: "🌧️" };
  if (code >= 71 && code <= 77) return { text: "Snow", emoji: "❄️" };
  if (code >= 80 && code <= 82) return { text: "Rain showers", emoji: "🌧️" };
  if (code >= 95) return { text: "Thunderstorm", emoji: "⛈️" };
  return { text: "Unknown", emoji: "🌡️" };
}

// 3. The main function
async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    status.textContent = "Please type a city name.";
    return;
  }

  status.textContent = "Loading...";
  result.classList.add("hidden");

  try {
    // Step A: city name -> latitude and longitude
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoResponse = await fetch(geoUrl);

    if (!geoResponse.ok) {
      throw new Error("Could not search for the city.");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results) {
      throw new Error(`Could not find "${city}".`);
    }

    const place = geoData.results[0];

    // Step B: latitude and longitude -> weather
    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error("Could not load the weather.");
    }

    const weatherData = await weatherResponse.json();
    const current = weatherData.current;
    const info = describeWeather(current.weather_code);

    // Step C: show it on the page
    cityName.textContent = `${place.name}, ${place.country}`;
    icon.textContent = info.emoji;
    temp.textContent = `${current.temperature_2m}°C`;
    description.textContent = info.text;
    humidity.textContent = `💧 ${current.relative_humidity_2m}%`;
    wind.textContent = `💨 ${current.wind_speed_10m} km/h`;

    status.textContent = "";
    result.classList.remove("hidden");
  } catch (error) {
    status.textContent = error.message;
  }
}

// 4. Connect the events
searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});