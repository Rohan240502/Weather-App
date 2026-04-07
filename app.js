/* ============================================================
   SkyPulse Weather App – app.js
   ============================================================ */

const API_KEY = '0bb8c1f6176c43afb91161602260704';
const BASE_URL = 'https://api.weatherapi.com/v1/current.json';

// ── DOM references ──────────────────────────────────────────
const locationInput  = document.getElementById('locationInput');
const searchBtn      = document.getElementById('searchBtn');
const loaderWrap     = document.getElementById('loaderWrap');
const errorCard      = document.getElementById('errorCard');
const errorMessage   = document.getElementById('errorMessage');
const weatherResult  = document.getElementById('weatherResult');
const cityChips      = document.querySelectorAll('.city-chip');

// Hero
const locationName   = document.getElementById('locationName');
const weatherDate    = document.getElementById('weatherDate');
const conditionText  = document.getElementById('conditionText');
const tempValue      = document.getElementById('tempValue');
const feelsLike      = document.getElementById('feelsLike');
const weatherIconLg  = document.getElementById('weatherIconLarge');
const conditionBadge = document.getElementById('conditionBadge');

// Unit toggle
const celsiusBtn     = document.getElementById('celsiusBtn');
const fahrenheitBtn  = document.getElementById('fahrenheitBtn');

// Stats
const statHumidityVal   = document.getElementById('statHumidityVal');
const humidityBar       = document.getElementById('humidityBar');
const statWindVal       = document.getElementById('statWindVal');
const windDir           = document.getElementById('windDir');
const statVisibilityVal = document.getElementById('statVisibilityVal');
const statPressureVal   = document.getElementById('statPressureVal');
const statUVVal         = document.getElementById('statUVVal');
const uvBadge           = document.getElementById('uvBadge');
const statCloudVal      = document.getElementById('statCloudVal');
const cloudBar          = document.getElementById('cloudBar');

// AQI
const aqiValue    = document.getElementById('aqiValue');
const aqiLabel    = document.getElementById('aqiLabel');
const aqiDesc     = document.getElementById('aqiDesc');
const pm25El      = document.getElementById('pm25');
const pm10El      = document.getElementById('pm10');
const coEl        = document.getElementById('co');
const no2El       = document.getElementById('no2');

// Sun
const sunriseTime = document.getElementById('sunriseTime');
const sunsetTime  = document.getElementById('sunsetTime');

// ── App state ───────────────────────────────────────────────
let weatherData = null;
let useFahrenheit = false;

// ── UV info helper ──────────────────────────────────────────
function getUVInfo(uv) {
  if (uv <= 2) return { label: 'Low',       cls: 'uv-low',  desc: 'No protection needed.' };
  if (uv <= 5) return { label: 'Moderate',  cls: 'uv-mod',  desc: 'Wear sunscreen (SPF 30+).' };
  if (uv <= 7) return { label: 'High',      cls: 'uv-high', desc: 'Seek shade during midday.' };
  if (uv <= 10) return { label: 'Very High', cls: 'uv-very', desc: 'Limit time outdoors.' };
  return         { label: 'Extreme',   cls: 'uv-very', desc: 'Stay indoors if possible.' };
}

// ── AQI info helper ─────────────────────────────────────────
function getAQIInfo(gb_index) {
  const levels = [
    null,
    { label: 'Good',                cls: 'aqi-1', desc: 'Air quality is satisfactory. No health risk.' },
    { label: 'Moderate',            cls: 'aqi-2', desc: 'Acceptable; some pollutants may affect very sensitive people.' },
    { label: 'Unhealthy for Some',  cls: 'aqi-3', desc: 'Members of sensitive groups may experience effects.' },
    { label: 'Unhealthy',           cls: 'aqi-4', desc: 'Everyone may begin to experience health effects.' },
    { label: 'Very Unhealthy',      cls: 'aqi-5', desc: 'Health warnings of emergency conditions.' },
    { label: 'Hazardous',           cls: 'aqi-6', desc: 'Health alert: everyone may experience serious effects.' },
  ];
  return levels[gb_index] || { label: 'Unknown', cls: 'aqi-1', desc: '' };
}

// ── Date formatter ───────────────────────────────────────────
function formatDate(localtime) {
  const dt = new Date(localtime);
  return dt.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ── Populate UI ─────────────────────────────────────────────
function populateWeather(data) {
  const c  = data.current;
  const l  = data.location;

  // Hero
  locationName.textContent  = `${l.name}, ${l.country}`;
  weatherDate.textContent   = formatDate(l.localtime);
  conditionText.textContent = c.condition.text;
  conditionBadge.textContent = c.condition.text;

  const iconUrl = 'https:' + c.condition.icon.replace('64x64', '128x128');
  weatherIconLg.src = iconUrl;
  weatherIconLg.alt = c.condition.text;

  updateTemperature();

  // Humidity
  statHumidityVal.textContent = `${c.humidity}%`;
  requestAnimationFrame(() => {
    humidityBar.style.width = `${c.humidity}%`;
  });

  // Wind
  statWindVal.textContent = `${c.wind_kph} km/h`;
  windDir.textContent     = `Direction: ${c.wind_dir}`;

  // Visibility
  statVisibilityVal.textContent = `${c.vis_km} km`;

  // Pressure
  statPressureVal.textContent = `${c.pressure_mb} hPa`;

  // UV
  const uvInfo = getUVInfo(c.uv);
  statUVVal.textContent    = c.uv;
  uvBadge.textContent      = uvInfo.label;
  uvBadge.className        = `uv-badge ${uvInfo.cls}`;

  // Cloud
  statCloudVal.textContent = `${c.cloud}%`;
  requestAnimationFrame(() => {
    cloudBar.style.width = `${c.cloud}%`;
  });

  // AQI
  if (c.air_quality) {
    const gb = c.air_quality['gb-defra-index'];
    const aqiInfo = getAQIInfo(gb);
    aqiValue.textContent    = gb || '—';
    aqiLabel.textContent    = aqiInfo.label;
    aqiLabel.className      = `aqi-label ${aqiInfo.cls}`;
    aqiDesc.textContent     = aqiInfo.desc;
    aqiValue.className      = `aqi-value ${aqiInfo.cls}`;
    pm25El.textContent      = `${c.air_quality.pm2_5?.toFixed(1) ?? '—'} μg/m³`;
    pm10El.textContent      = `${c.air_quality.pm10?.toFixed(1) ?? '—'} μg/m³`;
    coEl.textContent        = `${c.air_quality.co?.toFixed(1) ?? '—'} μg/m³`;
    no2El.textContent       = `${c.air_quality.no2?.toFixed(1) ?? '—'} μg/m³`;
  }

  // Sun (needs astronomy – we'll estimate or note unavailable in current endpoint)
  sunriseTime.textContent = 'N/A (Upgrade plan)';
  sunsetTime.textContent  = 'N/A (Upgrade plan)';
}

// ── Temperature display ──────────────────────────────────────
function updateTemperature() {
  if (!weatherData) return;
  const c = weatherData.current;
  if (useFahrenheit) {
    tempValue.textContent  = Math.round(c.temp_f);
    feelsLike.textContent  = `Feels like ${Math.round(c.feelslike_f)}°F`;
    fahrenheitBtn.classList.add('active');
    fahrenheitBtn.setAttribute('aria-pressed', 'true');
    celsiusBtn.classList.remove('active');
    celsiusBtn.setAttribute('aria-pressed', 'false');
  } else {
    tempValue.textContent  = Math.round(c.temp_c);
    feelsLike.textContent  = `Feels like ${Math.round(c.feelslike_c)}°C`;
    celsiusBtn.classList.add('active');
    celsiusBtn.setAttribute('aria-pressed', 'true');
    fahrenheitBtn.classList.remove('active');
    fahrenheitBtn.setAttribute('aria-pressed', 'false');
  }
}

// ── UI state helpers ─────────────────────────────────────────
function showLoader()  {
  loaderWrap.hidden   = false;
  errorCard.hidden    = true;
  weatherResult.hidden = true;
}
function hideLoader()  { loaderWrap.hidden = true; }
function showError(msg) {
  errorMessage.textContent = msg;
  errorCard.hidden = false;
  weatherResult.hidden = true;
}
function showResult()  { weatherResult.hidden = false; }

// Apply staggered animation delays to stat cards
function animateStatCards() {
  document.querySelectorAll('.stat-card').forEach((el, i) => {
    el.style.animationDelay = `${i * 60}ms`;
  });
}

// ── Fetch weather ────────────────────────────────────────────
async function fetchWeather(query) {
  if (!query.trim()) {
    showError('Please enter a location to search.');
    return;
  }

  searchBtn.disabled = true;
  showLoader();

  try {
    const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(query)}&aqi=yes`;
    const res  = await fetch(url);

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      const msg = err?.error?.message || `Error ${res.status}: Unable to fetch weather.`;
      throw new Error(msg);
    }

    const data = await res.json();
    weatherData = data;
    useFahrenheit = false;

    hideLoader();
    populateWeather(data);
    animateStatCards();
    showResult();

  } catch (e) {
    hideLoader();
    const msg = e.message.includes('Failed to fetch')
      ? 'Network error. Please check your internet connection.'
      : (e.message || 'Unknown error. Please try again.');
    showError(msg);
  } finally {
    searchBtn.disabled = false;
  }
}

// ── Event listeners ───────────────────────────────────────────
searchBtn.addEventListener('click', () => fetchWeather(locationInput.value));

locationInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') fetchWeather(locationInput.value);
});

cityChips.forEach(chip => {
  chip.addEventListener('click', () => {
    const city = chip.dataset.city;
    locationInput.value = city;
    fetchWeather(city);
  });
});

celsiusBtn.addEventListener('click', () => {
  useFahrenheit = false;
  updateTemperature();
});

fahrenheitBtn.addEventListener('click', () => {
  useFahrenheit = true;
  updateTemperature();
});

// ── On load: default city ────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  fetchWeather('London');
});
