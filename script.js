const apiKey = "d4a747d49224357d4fab7cc012649c8b";

document.getElementById("search-btn").addEventListener("click", function () {
    let city = document.getElementById("city-input").value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }

    getCoordinates(city);
});

function getCoordinates(city, secondAttempt = false) {
    const geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${city},PH&limit=1&appid=${apiKey}`;

    fetch(geoURL)
        .then(res => res.json())
        .then(data => {
            if (data.length === 0) {

                if (!secondAttempt && /\bcity\b/i.test(city)) {
                    let cleaned = city.replace(/\bcity\b/i, "").trim();
                    getCoordinates(cleaned, true);
                    return;
                }

                showError("Location not found in the Philippines.");
                return;
            }

            const apiCityName = data[0].name.toLowerCase();
            const userCityClean = city.toLowerCase().replace(/\bcity\b/i, "").trim();

            if (apiCityName !== userCityClean) {
                showError("Invalid city name. Please enter a valid Philippine city.");
                return;
            }

            const { lat, lon } = data[0];
            fetchWeather(lat, lon);
        })
        .catch(() => showError("Failed to fetch location."));
}


function fetchWeather(lat, lon) {
    const weatherURL =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    fetch(weatherURL)
        .then(res => res.json())
        .then(data => displayWeather(data))
        .catch(() => showError("Failed to fetch weather data."));
}


function displayWeather(data) {
    document.getElementById("error-message").classList.add("hidden");

    const cityName = data.name;
    const temp = data.main.temp;
    const condition = data.weather[0].description;
    const icon = data.weather[0].icon;

    document.getElementById("city-name").textContent = cityName;
    document.getElementById("weather-condition").textContent =
        condition.charAt(0).toUpperCase() + condition.slice(1);
    document.getElementById("temperature").textContent = `${temp}°C`;
    document.getElementById("weather-icon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

    document.getElementById("weather-result").classList.remove("hidden");
}

function showError(message) {
    const err = document.getElementById("error-message");
    err.textContent = message;
    err.classList.remove("hidden");

    document.getElementById("weather-result").classList.add("hidden");
}
