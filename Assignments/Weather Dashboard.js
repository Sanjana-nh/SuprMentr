// *** REPLACE THIS WITH YOUR OWN FREE KEY FROM OpenWeatherMap ***
const apiKey = 'YOUR_API_KEY_HERE'; 

// Select elements for interaction and state management
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const weatherDiv = document.getElementById('weather');
const cityName = document.getElementById('cityName');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');

// Event listener for the search button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

// Also allow pressing Enter in the input field
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

// MAIN ASYNC FUNCTION TO FETCH WEATHER
async function fetchWeather(city) {
    // Construct the API URL, including city, key, and units (metric for Celsius)
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // --- ACTIVATING LOADING STATE ---
    // Show loading, hide error & weather
    loadingDiv.classList.remove('hidden');
    errorDiv.classList.add('hidden');
    weatherDiv.classList.add('hidden');

    try {

        const response = await fetch(apiUrl); //

        // --- ERROR CHECKING (RESPONSE STATUS) ---
        if (!response.ok) { // Check for API errors (e.g., city not found)
            if(response.status === 404) {
                throw new Error('City not found.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key.');
            } else {
                throw new Error('Could not fetch weather data. Please try again later.');
            }
        }

        // --- SUCCESS CASE ---
        // Parse the JSON data
        const data = await response.json(); 
        // 
        // Call function to update UI with weather details
        displayWeather(data);

    } catch (error) { // --- FAILURE CASE (CATCH ERRORS) ---
        // 
        // Display generic or specific error message
        displayError(error.message);

    } finally {
        // --- DEACTIVATING LOADING STATE ---
        // Always hide loading state after attempt (success or failure)
        loadingDiv.classList.add('hidden');
    }
}

// Helper function to update UI with weather data
function displayWeather(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`; 
    // Construct weather icon URL using icon code from API data
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`; 
    weatherIcon.alt = data.weather[0].description;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;

    // Show weather data container
    weatherDiv.classList.remove('hidden');
}

// Helper function to update UI with error message
function displayError(message) {
    errorMessage.textContent = message;
    // Show error container
    errorDiv.classList.remove('hidden');
}