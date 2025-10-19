# 🌎 Global Weather Visualizer Dashboard

## Project Overview
The Global Weather Visualizer Dashboard is a clean, single-page application (SPA) that provides real-time weather data for any city in the world. This project focuses on modern frontend development, API consumption, and local data persistence for an improved user experience.

The application dynamically changes its visual theme (background color and gradient) based on the current weather condition (e.g., sunny, rain, snow).

## ✨ Features

* **Real-Time Data:** Fetches current weather information (temperature, humidity, wind speed, conditions) from the OpenWeatherMap API.
* **Dynamic Styling:** The dashboard background updates instantly to reflect the current weather conditions (e.g., clear skies use a warm yellow background; rain uses a deep blue/grey).
* **Icon Support:** Displays the official OpenWeatherMap icon for quick visual confirmation of the weather.
* **Unit Conversion:** Easily toggle the temperature display between Celsius (°C) and Fahrenheit (°F).
* **Search History:** Persists the last 5 successful search locations using `localStorage`, allowing users to quickly revisit recent cities.
* **Flexible Input:** Supports searching by City and State/Country. Input format example: `Lansing, MI, US`.
* **Keyboard Submit:** Users can press the **Enter** key to execute the search from the input field.

## ⚙️ Technical Stack

* **Language:** Vanilla JavaScript (ES6+)
* **Structure:** HTML5, CSS3
* **API:** OpenWeatherMap API (Current Weather Data)
* **Persistence:** HTML5 `localStorage`

## 🚀 Setup and Installation

Since this is a client-side application, deployment is quick and easy.

### Prerequisites

You must have an **API Key** from OpenWeatherMap. You can sign up for a free account on their website.

### Steps to Run Locally

1.  **Clone the Repository (If needed):**
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    cd global-weather-visualizer
    ```

2.  **Insert API Key:**
    * Open `script.js`.
    * Replace the placeholder value with your actual OpenWeatherMap API key:
        ```javascript
        const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY_HERE'; 
        ```

3.  **Launch:** Simply open the `index.html` file in your web browser.

## 🧭 Future Improvements

* **Geo-Lookup Enhancement:** Simplify user input by only requiring City and State/Province. The application should use the Geocoding API to look up and supply the necessary Country Code automatically.
* **Current Location:** Integrate the browser's Geolocation API to allow the user to view the weather for their current physical location instantly.