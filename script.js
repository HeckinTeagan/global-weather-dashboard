// --- Configuration ---
// 🚨 IMPORTANT: Replace the placeholder with your actual OpenWeatherMap API Key 🚨
const API_KEY = '346370d3a6c4bfc162b7e91a36488a8d'; //this is a limited key for demo purposes. replace with your own key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// --- DOM Element References ---
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const weatherDisplay = document.getElementById('weather-display');
const cityNameEl = document.getElementById('city-name');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const detailsEl = document.getElementById('details');
const errorMessageEl = document.getElementById('error-message');
const unitToggleButton = document.getElementById('unit-toggle');

// Global variable to track temperature unit and store weather data
let isCelsius = true;
let currentWeatherData = null; // Will store the fetched raw JSON data

// --- Event Listeners ---

// --- Event Listener for Enter Key ---
cityInput.addEventListener('keydown', (event) => {
    // Check if the pressed key is the 'Enter' key
    if (event.key === 'Enter') {
        // Prevent the default browser action (which might be form submission/page reload)
        event.preventDefault(); 
        
        // Trigger the search button's click handler
        searchButton.click();
    }
});
searchButton.addEventListener('click', () => {
    const rawInput = cityInput.value.trim();
    
    if (!rawInput) {
        displayError('Please enter a location (e.g., Lansing, MI, US).');
        return;
    }
    
    // Split input by comma and clean up any extra spaces
    const parts = rawInput.split(',').map(part => part.trim()).filter(part => part.length > 0);
    
    // The API prefers City,State,Country or City,Country
    // If the user only provides one part (like 'London'), we search with that.
    // If they provide multiple, we rely on the API handling the format.
    const cleanedQuery = parts.join(',');

    getWeatherData(cleanedQuery);
});

// 2. Unit Toggle Button Click
unitToggleButton.addEventListener('click', () => {
    if (currentWeatherData) {
        toggleTemperatureUnit(currentWeatherData);
    }
});


// --- Core Functionality ---

async function getWeatherData(query) {
    // Note: 'query' now holds the cleaned string (e.g., 'Lansing,MI,US')
    const url = `${BASE_URL}?q=${query}&units=metric&appid=${API_KEY}`;
    
    // Clear previous state
    weatherDisplay.classList.add('hidden');
    errorMessageEl.classList.add('hidden');
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `Location not found: ${response.status}`);
        }
        
        const data = await response.json();
        
        currentWeatherData = data;
        displayWeather(data);

        // Use the official city name returned by the API for history
        saveSearchHistory(`${data.name}, ${data.sys.country}`); 
        
    } catch (error) {
        console.error('Fetch error:', error);
        displayError(error.message);
    }
}


function displayWeather(data) {
    // 1. Reset the unit flag and the toggle button text to default (Celsius)
    isCelsius = true; 
    unitToggleButton.textContent = 'Switch to °F';
    
    // --- Conditional Styling Logic ---
    const weatherMain = data.weather[0].main.toLowerCase();
    const body = document.body;
    
    // Clear existing weather classes
    body.className = '';
    
    if (weatherMain in {clear:1, clouds:1, rain:1, snow:1, thunderstorm:1}) {
        body.classList.add(weatherMain);
    } else {
        body.classList.add('default');
    }

    // --- NEW: Get Icon URL ---
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // 2. Insert main data
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    
    // Combine icon and temperature display
    temperatureEl.innerHTML = `
        <img src="${iconUrl}" alt="${data.weather[0].description}" class="weather-icon">
        ${Math.round(data.main.temp)}°C
    `;
    
    // Capitalize first letter of description
    const description = data.weather[0].description;
    descriptionEl.textContent = description.charAt(0).toUpperCase() + description.slice(1);

    // 3. Insert detailed data
    detailsEl.innerHTML = `
        Humidity: ${data.main.humidity}% <br>
        Wind Speed: ${data.wind.speed} m/s
    `;
    
    // 4. Make the display visible and hide the error
    weatherDisplay.classList.remove('hidden');
    errorMessageEl.classList.add('hidden');
    
    // Store data globally 
    currentWeatherData = data;
}


function displayError(message) {
    weatherDisplay.classList.add('hidden');
    errorMessageEl.classList.remove('hidden');
    // Sanitize message slightly for better display
    errorMessageEl.textContent = `Error: ${message.replace('city not found', 'City not found')}`;
}


// --- Unit Conversion Function ---

function toggleTemperatureUnit(data) {
    const tempInC = data.main.temp;
    
    if (isCelsius) {
        // Convert Celsius to Fahrenheit: (C * 9/5) + 32
        const tempInF = (tempInC * 9/5) + 32;
        temperatureEl.textContent = `${Math.round(tempInF)}°F`;
        unitToggleButton.textContent = 'Switch to °C';
    } else {
        // Switch back to Celsius
        temperatureEl.textContent = `${Math.round(tempInC)}°C`;
        unitToggleButton.textContent = 'Switch to °F';
    }
    
    // Flip the flag
    isCelsius = !isCelsius;
}
// --- History Functionality ---

const HISTORY_KEY = 'weatherHistory';
const MAX_HISTORY = 5;

// Function to save the last searched city
function saveSearchHistory(city) {
    let history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    
    // Remove the city if it already exists to move it to the front
    history = history.filter(h => h.toLowerCase() !== city.toLowerCase());
    
    // Add the new city to the front of the array
    history.unshift(city);
    
    // Trim the array to the max allowed history length
    history = history.slice(0, MAX_HISTORY);
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    
    // Now re-render the history display
    renderHistory();
}

// Function to display the history buttons
function renderHistory() {
    // Ensure the container exists in the HTML, otherwise append it
    let container = document.getElementById('history-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'history-container';
        container.style.marginTop = '20px';
        document.querySelector('.weather-app').appendChild(container);
    }
    
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    container.innerHTML = history.map(city => 
        `<button class="history-btn">${city}</button>`
    ).join('');
    
    // Add event listeners to the new buttons
    container.querySelectorAll('.history-btn').forEach(button => {
        button.addEventListener('click', () => {
            cityInput.value = button.textContent;
            getWeatherData(button.textContent);
        });
    });
}

// Function to call on page load
window.onload = renderHistory;