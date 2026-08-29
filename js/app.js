const cityInput =
    document.getElementById(
        "cityInput"
    );

const searchButton =
    document.getElementById(
        "searchButton"
    );

const locationButton =
    document.getElementById(
        "locationButton"
    );

const unitToggle =
    document.getElementById(
        "unitToggle"
    );

const autocompleteList =
    document.getElementById(
        "autocompleteList"
    );

const loadingState =
    document.getElementById(
        "loadingState"
    );

const errorState =
    document.getElementById(
        "errorState"
    );

const errorMessage =
    document.getElementById(
        "errorMessage"
    );

const welcomeState =
    document.getElementById(
        "welcomeState"
    );

const weatherContent =
    document.getElementById(
        "weatherContent"
    );

const favoriteButton =
    document.getElementById(
        "favoriteButton"
    );

const hourlyForecast =
    document.getElementById(
        "hourlyForecast"
    );

const forecastGrid =
    document.getElementById(
        "forecastGrid"
    );

const favoritesContainer =
    document.getElementById(
        "favoritesContainer"
    );

const favoritesEmpty =
    document.getElementById(
        "favoritesEmpty"
    );


let currentUnit = "C";

let currentWeatherData = null;

let currentForecastData = null;

let autocompleteTimer = null;


const FAVORITES_KEY =
    "weathernow_favorites";


function celsiusToFahrenheit(
    temperature
) {
    return (
        temperature * 9 / 5
    ) + 32;
}


function formatTemperature(
    temperature
) {
    let value =
        Number(temperature);

    if (
        currentUnit === "F"
    ) {
        value =
            celsiusToFahrenheit(
                value
            );
    }

    return (
        `${Math.round(value)}°`
    );
}


function getWindUnit() {
    return currentUnit === "C"
        ? "m/s"
        : "mph";
}


function getWindSpeed(speed) {
    if (
        currentUnit === "F"
    ) {
        return (
            speed * 2.23694
        ).toFixed(1);
    }

    return speed.toFixed(1);
}


function getWeatherIcon(
    condition
) {
    const value =
        String(condition)
            .toLowerCase();

    if (
        value.includes(
            "thunder"
        )
    ) {
        return "⛈️";
    }

    if (
        value.includes("drizzle")
    ) {
        return "🌦️";
    }

    if (
        value.includes("rain")
    ) {
        return "🌧️";
    }

    if (
        value.includes("snow")
    ) {
        return "🌨️";
    }

    if (
        value.includes("mist") ||
        value.includes("fog") ||
        value.includes("haze") ||
        value.includes("smoke")
    ) {
        return "🌫️";
    }

    if (
        value.includes("cloud")
    ) {
        return "☁️";
    }

    if (
        value.includes("clear")
    ) {
        return "☀️";
    }

    return "🌤️";
}


function degreesToDirection(
    degrees
) {
    const directions = [
        "N",
        "NE",
        "E",
        "SE",
        "S",
        "SW",
        "W",
        "NW"
    ];

    const index =
        Math.round(
            Number(degrees) / 45
        ) % 8;

    return directions[index];
}


function capitalizeWords(
    text
) {
    return String(text)
        .split(" ")
        .map(
            word =>
                word
                    .charAt(0)
                    .toUpperCase() +
                word.slice(1)
        )
        .join(" ");
}


function showLoading() {
    loadingState
        .classList
        .remove("hidden");

    errorState
        .classList
        .add("hidden");

    welcomeState
        .classList
        .add("hidden");

    weatherContent
        .classList
        .add("hidden");
}


function hideLoading() {
    loadingState
        .classList
        .add("hidden");
}


function showError(message) {
    hideLoading();

    welcomeState
        .classList
        .add("hidden");

    weatherContent
        .classList
        .add("hidden");

    errorMessage.textContent =
        message ||
        "Unable to load weather.";

    errorState
        .classList
        .remove("hidden");
}


function showWeather() {
    hideLoading();

    errorState
        .classList
        .add("hidden");

    welcomeState
        .classList
        .add("hidden");

    weatherContent
        .classList
        .remove("hidden");
}


function getFavorites() {
    try {
        const favorites =
            JSON.parse(
                localStorage.getItem(
                    FAVORITES_KEY
                )
            );

        return Array.isArray(
            favorites
        )
            ? favorites
            : [];

    } catch (error) {
        return [];
    }
}


function saveFavorites(
    favorites
) {
    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );
}


function getCurrentCityLabel() {
    if (!currentWeatherData) {
        return "";
    }

    const name =
        currentWeatherData.name;

    const country =
        currentWeatherData
            .sys
            ?.country || "";

    return country
        ? `${name}, ${country}`
        : name;
}


function isCurrentCityFavorite() {
    const current =
        getCurrentCityLabel();

    if (!current) {
        return false;
    }

    return getFavorites()
        .some(
            city =>
                city
                    .toLowerCase() ===
                current
                    .toLowerCase()
        );
}


function updateFavoriteButton() {
    if (
        !currentWeatherData
    ) {
        return;
    }

    const active =
        isCurrentCityFavorite();

    favoriteButton.textContent =
        active
            ? "★"
            : "☆";

    favoriteButton
        .classList
        .toggle(
            "active",
            active
        );

    favoriteButton.title =
        active
            ? "Remove from favorites"
            : "Add to favorites";
}


function toggleFavorite() {
    if (
        !currentWeatherData
    ) {
        return;
    }

    const city =
        getCurrentCityLabel();

    let favorites =
        getFavorites();

    const existingIndex =
        favorites.findIndex(
            item =>
                item
                    .toLowerCase() ===
                city
                    .toLowerCase()
        );

    if (
        existingIndex >= 0
    ) {
        favorites.splice(
            existingIndex,
            1
        );
    } else {
        favorites.push(city);
    }

    saveFavorites(
        favorites
    );

    updateFavoriteButton();

    renderFavorites();
}


function removeFavorite(
    city
) {
    const favorites =
        getFavorites()
            .filter(
                item =>
                    item !== city
            );

    saveFavorites(
        favorites
    );

    updateFavoriteButton();

    renderFavorites();
}


function renderFavorites() {
    const favorites =
        getFavorites();

    favoritesContainer.innerHTML =
        "";

    favoritesEmpty
        .classList
        .toggle(
            "hidden",
            favorites.length > 0
        );

    favorites.forEach(
        city => {

            const wrapper =
                document
                    .createElement(
                        "div"
                    );

            wrapper.className =
                "favorite-city";


            const cityButton =
                document
                    .createElement(
                        "button"
                    );

            cityButton.type =
                "button";

            cityButton.className =
                "favorite-city";

            cityButton.innerHTML =
                `<span>📍</span>
                 <span>${city}</span>`;


            cityButton.addEventListener(
                "click",
                () => {
                    loadWeatherByCity(
                        city
                    );
                }
            );


            const removeButton =
                document
                    .createElement(
                        "button"
                    );

            removeButton.type =
                "button";

            removeButton.className =
                "favorite-remove";

            removeButton.textContent =
                "×";

            removeButton.title =
                "Remove favorite";


            removeButton.addEventListener(
                "click",
                event => {

                    event.stopPropagation();

                    removeFavorite(
                        city
                    );
                }
            );


            wrapper.appendChild(
                cityButton
            );

            wrapper.appendChild(
                removeButton
            );

            favoritesContainer
                .appendChild(
                    wrapper
                );
        }
    );
}


function renderCurrentWeather(
    data
) {
    const condition =
        data.weather?.[0]?.main ||
        "Weather";

    const description =
        data.weather?.[0]
            ?.description ||
        condition;


    document
        .getElementById(
            "cityName"
        )
        .textContent =
        getCurrentCityLabel();


    document
        .getElementById(
            "currentDate"
        )
        .textContent =
        new Intl.DateTimeFormat(
            "en-US",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        ).format(
            new Date()
        );


    document
        .getElementById(
            "currentWeatherIcon"
        )
        .textContent =
        getWeatherIcon(
            condition
        );


    document
        .getElementById(
            "weatherCondition"
        )
        .textContent =
        condition;


    document
        .getElementById(
            "weatherDescription"
        )
        .textContent =
        capitalizeWords(
            description
        );


    document
        .getElementById(
            "currentTemperature"
        )
        .textContent =
        formatTemperature(
            data.main.temp
        );


    document
        .getElementById(
            "feelsLike"
        )
        .textContent =
        formatTemperature(
            data.main.feels_like
        );


    document
        .getElementById(
            "tempHigh"
        )
        .textContent =
        formatTemperature(
            data.main.temp_max
        );


    document
        .getElementById(
            "tempLow"
        )
        .textContent =
        formatTemperature(
            data.main.temp_min
        );


    document
        .getElementById(
            "humidity"
        )
        .textContent =
        `${data.main.humidity}%`;


    document
        .getElementById(
            "windSpeed"
        )
        .textContent =
        `${getWindSpeed(
            data.wind?.speed || 0
        )} ${getWindUnit()}`;


    document
        .getElementById(
            "windDirection"
        )
        .textContent =
        degreesToDirection(
            data.wind?.deg || 0
        );


    document
        .getElementById(
            "pressure"
        )
        .textContent =
        `${data.main.pressure} hPa`;


    document
        .getElementById(
            "visibility"
        )
        .textContent =
        `${(
            (data.visibility || 0)
            / 1000
        ).toFixed(1)} km`;


    document
        .getElementById(
            "lastUpdated"
        )
        .textContent =
        new Intl.DateTimeFormat(
            "en-US",
            {
                hour: "numeric",
                minute: "2-digit"
            }
        ).format(
            new Date()
        );


    updateFavoriteButton();
}


function renderHourlyForecast(
    data
) {
    hourlyForecast.innerHTML =
        "";

    const upcoming =
        data.list.slice(0, 6);

    upcoming.forEach(
        item => {

            const date =
                new Date(
                    item.dt * 1000
                );

            const time =
                new Intl
                    .DateTimeFormat(
                        "en-US",
                        {
                            hour:
                                "numeric"
                        }
                    )
                    .format(date);

            const condition =
                item.weather?.[0]
                    ?.main ||
                "Clouds";

            const description =
                item.weather?.[0]
                    ?.description ||
                condition;


            const card =
                document
                    .createElement(
                        "article"
                    );

            card.className =
                "hourly-card";


            card.innerHTML = `
                <p class="hourly-time">
                    ${time}
                </p>

                <div class="hourly-icon">
                    ${getWeatherIcon(
                        condition
                    )}
                </div>

                <p class="hourly-temp">
                    ${formatTemperature(
                        item.main.temp
                    )}
                </p>

                <p class="hourly-desc">
                    ${description}
                </p>
            `;


            hourlyForecast
                .appendChild(card);
        }
    );
}


function getDailyForecastItems(
    data
) {
    const days =
        new Map();


    data.list.forEach(
        item => {

            const date =
                new Date(
                    item.dt * 1000
                );

            const dateKey =
                date
                    .toISOString()
                    .split("T")[0];


            if (
                !days.has(
                    dateKey
                )
            ) {
                days.set(
                    dateKey,
                    []
                );
            }


            days.get(
                dateKey
            ).push(item);
        }
    );


    const result = [];


    for (
        const [
            dateKey,
            items
        ]
        of days.entries()
    ) {

        const noonItem =
            items.find(
                item =>
                    item.dt_txt
                        ?.includes(
                            "12:00:00"
                        )
            ) ||
            items[
                Math.floor(
                    items.length / 2
                )
            ];


        const highs =
            items.map(
                item =>
                    item.main.temp_max
            );


        const lows =
            items.map(
                item =>
                    item.main.temp_min
            );


        result.push({
            dateKey,
            representative:
                noonItem,

            high:
                Math.max(
                    ...highs
                ),

            low:
                Math.min(
                    ...lows
                )
        });


        if (
            result.length === 5
        ) {
            break;
        }
    }


    return result;
}


function renderForecast(
    data
) {
    renderHourlyForecast(
        data
    );

    forecastGrid.innerHTML =
        "";

    const dailyItems =
        getDailyForecastItems(
            data
        );


    dailyItems.forEach(
        day => {

            const item =
                day.representative;

            const date =
                new Date(
                    `${day.dateKey}T12:00:00`
                );

            const condition =
                item.weather?.[0]
                    ?.main ||
                "Clouds";

            const description =
                item.weather?.[0]
                    ?.description ||
                condition;


            const card =
                document
                    .createElement(
                        "article"
                    );

            card.className =
                "forecast-card";


            card.innerHTML = `
                <p class="forecast-day">
                    ${
                        new Intl
                            .DateTimeFormat(
                                "en-US",
                                {
                                    weekday:
                                        "short"
                                }
                            )
                            .format(date)
                    }
                </p>

                <p class="forecast-date">
                    ${
                        new Intl
                            .DateTimeFormat(
                                "en-US",
                                {
                                    month:
                                        "short",
                                    day:
                                        "numeric"
                                }
                            )
                            .format(date)
                    }
                </p>

                <div class="forecast-icon">
                    ${getWeatherIcon(
                        condition
                    )}
                </div>

                <p class="forecast-condition">
                    ${description}
                </p>

                <p class="forecast-temp">
                    ${formatTemperature(
                        day.high
                    )}

                    <span class="forecast-low">
                        ${formatTemperature(
                            day.low
                        )}
                    </span>
                </p>
            `;


            forecastGrid
                .appendChild(card);
        }
    );
}


function renderAllWeather() {
    if (
        !currentWeatherData ||
        !currentForecastData
    ) {
        return;
    }

    renderCurrentWeather(
        currentWeatherData
    );

    renderForecast(
        currentForecastData
    );
}


async function loadWeatherByCity(
    city
) {
    const cleanCity =
        String(city).trim();

    if (!cleanCity) {
        showError(
            "Please enter a city name."
        );

        return;
    }

    closeAutocomplete();

    showLoading();

    try {

        const bundle =
            await window
                .weatherService
                .getWeatherBundleByCity(
                    cleanCity
                );

        currentWeatherData =
            bundle.current;

        currentForecastData =
            bundle.forecast;

        cityInput.value =
            currentWeatherData.name;

        renderAllWeather();

        showWeather();

    } catch (error) {

        const message =
            String(
                error.message ||
                ""
            );


        if (
            message
                .toLowerCase()
                .includes(
                    "city not found"
                )
        ) {
            showError(
                "City not found. Please check the city name."
            );

            return;
        }


        showError(
            message ||
            "Unable to fetch weather information."
        );
    }
}


async function loadWeatherByCoordinates(
    latitude,
    longitude
) {
    showLoading();

    closeAutocomplete();


    try {

        const bundle =
            await window
                .weatherService
                .getWeatherBundleByCoordinates(
                    latitude,
                    longitude
                );

        currentWeatherData =
            bundle.current;

        currentForecastData =
            bundle.forecast;

        cityInput.value =
            currentWeatherData.name;

        renderAllWeather();

        showWeather();

    } catch (error) {

        showError(
            error.message ||
            "Unable to fetch weather for your location."
        );
    }
}


function useCurrentLocation() {
    if (
        !navigator.geolocation
    ) {
        showError(
            "Geolocation is not supported by this browser."
        );

        return;
    }


    locationButton.disabled =
        true;


    navigator.geolocation
        .getCurrentPosition(

            position => {

                locationButton.disabled =
                    false;

                loadWeatherByCoordinates(
                    position.coords
                        .latitude,

                    position.coords
                        .longitude
                );
            },

            error => {

                locationButton.disabled =
                    false;

                let message =
                    "Unable to access your location.";


                if (
                    error.code ===
                    error.PERMISSION_DENIED
                ) {
                    message =
                        "Location permission was denied.";
                }


                showError(
                    message
                );
            },

            {
                enableHighAccuracy:
                    true,

                timeout:
                    10000
            }
        );
}


function toggleUnit() {
    currentUnit =
        currentUnit === "C"
            ? "F"
            : "C";

    unitToggle.textContent =
        `°${currentUnit}`;

    renderAllWeather();
}


function closeAutocomplete() {
    autocompleteList.innerHTML =
        "";
}


function formatCitySuggestion(
    city
) {
    const pieces = [
        city.name
    ];

    if (city.state) {
        pieces.push(
            city.state
        );
    }

    if (city.country) {
        pieces.push(
            city.country
        );
    }

    return pieces.join(", ");
}


async function updateAutocomplete() {
    const query =
        cityInput.value.trim();

    closeAutocomplete();


    if (
        query.length < 2
    ) {
        return;
    }


    try {

        const results =
            await window
                .weatherService
                .searchCities(
                    query
                );


        results.forEach(
            city => {

                const button =
                    document
                        .createElement(
                            "button"
                        );

                button.type =
                    "button";

                button.className =
                    "autocomplete-item";

                button.innerHTML = `
                    <span>📍</span>

                    <span>
                        ${formatCitySuggestion(
                            city
                        )}
                    </span>
                `;


                button
                    .addEventListener(
                        "click",
                        () => {

                            cityInput.value =
                                city.name;

                            closeAutocomplete();

                            loadWeatherByCoordinates(
                                city.lat,
                                city.lon
                            );
                        }
                    );


                autocompleteList
                    .appendChild(
                        button
                    );
            }
        );

    } catch (error) {
        closeAutocomplete();
    }
}


searchButton
    .addEventListener(
        "click",
        () => {
            loadWeatherByCity(
                cityInput.value
            );
        }
    );


cityInput
    .addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {
                loadWeatherByCity(
                    cityInput.value
                );
            }
        }
    );


cityInput
    .addEventListener(
        "input",
        () => {

            clearTimeout(
                autocompleteTimer
            );

            autocompleteTimer =
                setTimeout(
                    updateAutocomplete,
                    350
                );
        }
    );


locationButton
    .addEventListener(
        "click",
        useCurrentLocation
    );


unitToggle
    .addEventListener(
        "click",
        toggleUnit
    );


favoriteButton
    .addEventListener(
        "click",
        toggleFavorite
    );


document
    .addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(
                    ".search-input-wrapper"
                )
            ) {
                closeAutocomplete();
            }
        }
    );


renderFavorites();