# 🌤 SkyPulse — Real-Time Weather App

> A stunning, fully responsive weather app that fetches live weather data for any city in the world.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![WeatherAPI](https://img.shields.io/badge/WeatherAPI.com-00B4D8?style=for-the-badge&logo=cloud&logoColor=white)](https://www.weatherapi.com)

---

## ✨ Features

- 🔍 **Search any city** — type a city name, zip code, or landmark
- ⚡ **Quick Pick chips** — instantly load weather for New York, Tokyo, London, Mumbai & Paris
- 🌡️ **Live Temperature** — current temp + "feels like", with **°C / °F toggle**
- 💧 **Detailed Stats** — Humidity, Wind Speed & Direction, Visibility, Pressure, UV Index, Cloud Cover
- 🌫️ **Air Quality Index (AQI)** — PM2.5, PM10, CO, NO₂ breakdown with color-coded severity
- 🌅 **Sun Times** — Sunrise & Sunset section
- 🎨 **Glassmorphism UI** — dark theme with animated gradient blobs and floating weather icons
- 📱 **Fully Responsive** — works great on desktop, tablet, and mobile

---

## 🚀 Live Demo

> Open `index.html` directly in your browser, or serve it locally:

```bash
npx serve .
```

Then visit: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure & semantics |
| CSS3 | Glassmorphism design, animations, responsive layout |
| Vanilla JavaScript | API calls, DOM manipulation, unit toggling |
| [WeatherAPI.com](https://www.weatherapi.com) | Live weather + AQI data |

---

## 📁 Project Structure

```
Weather App/
├── index.html    ← App structure & layout
├── style.css     ← All styling (dark theme, glassmorphism, animations)
├── app.js        ← WeatherAPI integration & UI logic
└── README.md     ← You are here
```

---

## 🔧 Setup & Usage

1. **Clone the repo**
   ```bash
   git clone https://github.com/Rohan240502/Weather-App.git
   cd Weather-App
   ```

2. **Open in browser**
   - Simply open `index.html` in any modern browser, OR
   - Use VS Code **Live Server** extension (recommended)

3. **Search a city**
   - Type any city in the search bar and press **Enter** or click **Search**
   - Or click one of the quick-pick city chips

> ⚠️ The API key is included for demo purposes. For production, store keys securely using environment variables or a backend proxy.

---

## 🌐 API Reference

This app uses the [WeatherAPI.com](https://www.weatherapi.com) Current Weather endpoint:

```
GET http://api.weatherapi.com/v1/current.json?key=YOUR_KEY&q={city}&aqi=yes
```

**Data returned:**
- `temp_c` / `temp_f` — Temperature
- `feelslike_c` / `feelslike_f` — Feels like temperature
- `humidity`, `wind_kph`, `wind_dir` — Wind & humidity
- `vis_km`, `pressure_mb`, `uv`, `cloud` — Atmosphere data
- `air_quality` — AQI with pollutant breakdown

---

## 📸 Preview

| Feature | Description |
|---|---|
| 🎨 Hero Card | Location name, date, condition, large weather icon |
| 📊 Stats Grid | 6 cards with animated progress bars |
| 🌫️ AQI Section | Color-coded air quality with pollutant values |
| 🌅 Sun Arc | Visual sunrise/sunset display |

---

## 👨‍💻 Author

**Rohan** — [GitHub @Rohan240502](https://github.com/Rohan240502)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
