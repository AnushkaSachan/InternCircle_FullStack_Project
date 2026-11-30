
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading weather...";
    searchBtn.disabled = true;

    try {
        // Step 1: Find the city's latitude and longitude
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const place = geoData.results[0];
        const latitude = place.latitude;
        const longitude = place.longitude;

        // Step 2: Get current weather
        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Step 3: Convert weather code into condition and icon
        const code = current.weather_code;
        let condition = "Unknown";
        let icon = "🌤️";

        if (code === 0) {
            condition = "Clear Sky";
            icon = current.is_day ? "☀️" : "🌙";
        } else if (code <= 3) {
            condition = "Partly Cloudy";
            icon = "⛅";
        } else if (code === 45 || code === 48) {
            condition = "Foggy";
            icon = "🌫️";
        } else if (code >= 51 && code <= 55) {
            condition = "Drizzle";
            icon = "🌦️";
        } else if (code >= 61 && code <= 65) {
            condition = "Rainy";
            icon = "🌧️";
        } else if (code >= 71 && code <= 77) {
            condition = "Snowy";
            icon = "❄️";
        } else if (code >= 80 && code <= 82) {
            condition = "Rain Showers";
            icon = "🌦️";
        } else if (code >= 95) {
            condition = "Thunderstorm";
            icon = "⛈️";
        }

        // Step 4: Display weather information
        document.getElementById("cityName").textContent =
            `${place.name}, ${place.country}`;

        document.getElementById("weatherIcon").textContent = icon;

        document.getElementById("temperature").textContent =
            `${Math.round(current.temperature_2m)}°C`;

        document.getElementById("condition").textContent = condition;

        document.getElementById("humidity").textContent =
            `${current.relative_humidity_2m}%`;

        document.getElementById("wind").textContent =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("feelsLike").textContent =
            `${Math.round(current.apparent_temperature)}°C`;

        message.textContent = "";

    } catch (error) {
        message.textContent = error.message || "Something went wrong. Please try again.";
    } finally {
        searchBtn.disabled = false;
    }
}

// Search button click
searchBtn.addEventListener("click", getWeather);

// Search when Enter is pressed
cityInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
