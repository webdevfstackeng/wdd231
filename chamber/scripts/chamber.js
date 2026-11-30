const currentTemp = document.querySelector('#current-temp');
const weatherIcon = document.querySelector('#weather-icon');  
const captionDesc = document.querySelector('figcaption');
const forecastContainer = document.querySelector('#forecast-container');

// Required variables
const apiKey = '938a762003d285fe4bb5410bfcfd18f4'; // Keep your API key here
const lat = '-24.65'; // Gaborone latitude
const lon = '25.90';  // Gaborone longitude

const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
 
async function apiFetch() {
  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl)
    ]);

    if (currentRes.ok && forecastRes.ok) {
      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();

      displayCurrentWeather(currentData);
      displayForecast(forecastData);
    } else {
      throw Error(`Weather API error: ${currentRes.status} / ${forecastRes.status}`);
    }
  } catch (error) {
    console.error(error);
  }
}

// Display Current Weather
function displayCurrentWeather(data) {
  currentTemp.innerHTML = `${data.main.temp.toFixed(0)}&deg;C`;
  
  const iconsrc = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  const desc = data.weather[0].description;

  weatherIcon.setAttribute('src', iconsrc);
  weatherIcon.setAttribute('alt', desc);
  captionDesc.textContent = desc;
}

// Display 3-Day Forecast with Icons
function displayForecast(data) {
  forecastContainer.innerHTML = '';

  const threeDayForecast = data.list
    .filter(item => item.dt_txt.includes('12:00:00'))
    .slice(0, 3);

  threeDayForecast.forEach(day => {
    const date = new Date(day.dt * 1000);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const temp = day.main.temp.toFixed(0);
    
    const iconCode = day.weather[0].icon || '02d';
    const iconDesc = day.weather[0].description || 'Clear sky';
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    const dayCard = document.createElement('div');
    dayCard.classList.add('forecast-day');
    dayCard.innerHTML = `
      <p class="day-name">${dayName}</p>
      <img src="${iconUrl}" alt="${iconDesc}" width="50" height="50" loading="lazy">
      <p class="day-desc">${iconDesc}</p>
      <p class="day-temp">${temp}&deg;C</p>
    `;

    forecastContainer.appendChild(dayCard);
  });
}

// Execute weather fetch
apiFetch();

// Memeber spotlights (JSON Data)
const membersURL = 'data/members.json';
const spotlightContainer = document.querySelector('#spotlight-container');

async function loadSpotlights() {
  if (!spotlightContainer) return;

  try {
    const response = await fetch(membersURL);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    const allMembers = Array.isArray(data) ? data : data.members;

    // Filter the entire list to keep ONLY Gold or Silver members
    const eligibleMembers = allMembers.filter(member => {
      const level = String(member.membership_level).trim().toLowerCase();
      return level === 'gold' || level === 'silver';
    });

    // Fisher-Yates shuffle across all eligible Gold/Silver members
    for (let i = eligibleMembers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [eligibleMembers[i], eligibleMembers[j]] = [eligibleMembers[j], eligibleMembers[i]];
    }

    // Slice the first 3 randomly shuffled members
    const randomThree = eligibleMembers.slice(0, 3);

    // Render the 3 cards
    displaySpotlights(randomThree);

  } catch (error) {
    console.error('Error loading member spotlights:', error);
    spotlightContainer.innerHTML = '<p>Unable to load member spotlights at this time.</p>';
  }
}

function displaySpotlights(members) {
  spotlightContainer.innerHTML = '';

  members.forEach(member => {
    const card = document.createElement('article');
    card.classList.add('spotlight-card', member.membership_level.toLowerCase());

    card.innerHTML = `
      <span class="badge">${member.membership_level} Member</span>
      <h3>${member.name}</h3>
      <img src="${member.image}" alt="${member.name} logo" width="120" height="120" loading="lazy">
      <div class="spotlight-contact">
        <p><strong>Address:</strong> ${member.address}</p>
        <p><strong>WhatsApp:</strong> <a href="tel:${member.whatsapp_number}">${member.whatsapp_number}</a></p>
        <p><strong>Website:</strong> <a href="${member.websiteurl}" target="_blank" rel="noopener">Visit Website</a></p>
      </div>
    `;

    spotlightContainer.appendChild(card);
  });
}

// Run on every page render
loadSpotlights();


function getLocalWeatherIcon(code) {
  const iconMap = {
    '01d': 'images/weather-sun.svg',
    '01n': 'images/weather-moon.svg',
    '02d': 'images/weather-partly-cloudy.svg',
    // '02n': 'images/weather-partly-cloudy.svg',
    // '03d': 'images/weather-cloud.svg',
    // '03n': 'images/weather-cloud.svg',
    // '04d': 'images/weather-cloud.svg',
    // '04n': 'images/weather-cloud.svg',
    // '09d': 'images/weather-rain.svg',
    // '09n': 'images/weather-rain.svg',
    // '10d': 'images/weather-rain.svg',
    // '10n': 'images/weather-rain.svg',
    // '11d': 'images/weather-storm.svg',
    // '11n': 'images/weather-storm.svg'
  };
  return iconMap[code] || 'images/weather-partly-cloudy.svg';
}
  