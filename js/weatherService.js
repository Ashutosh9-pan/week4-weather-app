class WeatherService {
    constructor() {
this.apiKey =
    window.WEATHER_API_KEY || "";
        

        this.baseUrl =
            "https://api.openweathermap.org";

        this.cachePrefix =
            "weathernow_cache_";

        this.cacheDuration =
            10 * 60 * 1000;
    }


    ensureApiKey() {
        if (
            !this.apiKey ||
            this.apiKey ===
                "PASTE_YOUR_OPENWEATHER_API_KEY_HERE"
        ) {
            throw new Error(
                "OpenWeather API key is missing."
            );
        }
    }


    getCacheKey(key) {
        return (
            this.cachePrefix +
            key
        );
    }


    getFromCache(key) {
        try {
            const saved =
                localStorage.getItem(
                    this.getCacheKey(key)
                );

            if (!saved) {
                return null;
            }

            const cached =
                JSON.parse(saved);

            const age =
                Date.now() -
                cached.timestamp;

            if (
                age >
                this.cacheDuration
            ) {
                localStorage.removeItem(
                    this.getCacheKey(key)
                );

                return null;
            }

            return cached.data;

        } catch (error) {
            return null;
        }
    }


    saveToCache(key, data) {
        try {
            localStorage.setItem(
                this.getCacheKey(key),

                JSON.stringify({
                    timestamp:
                        Date.now(),

                    data
                })
            );

        } catch (error) {
            console.warn(
                "Weather cache unavailable."
            );
        }
    }


    async fetchJson(url) {
        const response =
            await fetch(url);

        if (!response.ok) {

            let message =
                "Unable to fetch weather data.";

            try {
                const errorData =
                    await response.json();

                if (
                    errorData?.message
                ) {
                    message =
                        errorData.message;
                }

            } catch (error) {
                // Ignore JSON parsing error.
            }

            throw new Error(message);
        }

        return response.json();
    }


    async getCurrentWeatherByCity(
        cityName
    ) {
        this.ensureApiKey();

        const cleanCity =
            cityName
                .trim()
                .toLowerCase();

        const cacheKey =
            `current_city_${cleanCity}`;

        const cached =
            this.getFromCache(
                cacheKey
            );

        if (cached) {
            return cached;
        }

        const url =
            `${this.baseUrl}` +
            `/data/2.5/weather` +
            `?q=${encodeURIComponent(
                cityName.trim()
            )}` +
            `&appid=${this.apiKey}` +
            `&units=metric`;

        const data =
            await this.fetchJson(url);

        this.saveToCache(
            cacheKey,
            data
        );

        return data;
    }


    async getCurrentWeatherByCoordinates(
        latitude,
        longitude
    ) {
        this.ensureApiKey();

        const lat =
            Number(latitude)
                .toFixed(3);

        const lon =
            Number(longitude)
                .toFixed(3);

        const cacheKey =
            `current_coords_${lat}_${lon}`;

        const cached =
            this.getFromCache(
                cacheKey
            );

        if (cached) {
            return cached;
        }

        const url =
            `${this.baseUrl}` +
            `/data/2.5/weather` +
            `?lat=${latitude}` +
            `&lon=${longitude}` +
            `&appid=${this.apiKey}` +
            `&units=metric`;

        const data =
            await this.fetchJson(url);

        this.saveToCache(
            cacheKey,
            data
        );

        return data;
    }


    async getForecastByCoordinates(
        latitude,
        longitude
    ) {
        this.ensureApiKey();

        const lat =
            Number(latitude)
                .toFixed(3);

        const lon =
            Number(longitude)
                .toFixed(3);

        const cacheKey =
            `forecast_${lat}_${lon}`;

        const cached =
            this.getFromCache(
                cacheKey
            );

        if (cached) {
            return cached;
        }

        const url =
            `${this.baseUrl}` +
            `/data/2.5/forecast` +
            `?lat=${latitude}` +
            `&lon=${longitude}` +
            `&appid=${this.apiKey}` +
            `&units=metric`;

        const data =
            await this.fetchJson(url);

        this.saveToCache(
            cacheKey,
            data
        );

        return data;
    }


    async searchCities(
        query,
        limit = 5
    ) {
        this.ensureApiKey();

        const cleanQuery =
            query.trim();

        if (
            cleanQuery.length < 2
        ) {
            return [];
        }

        const cacheKey =
            `search_${cleanQuery.toLowerCase()}`;

        const cached =
            this.getFromCache(
                cacheKey
            );

        if (cached) {
            return cached;
        }

        const url =
            `${this.baseUrl}` +
            `/geo/1.0/direct` +
            `?q=${encodeURIComponent(
                cleanQuery
            )}` +
            `&limit=${limit}` +
            `&appid=${this.apiKey}`;

        const data =
            await this.fetchJson(url);

        this.saveToCache(
            cacheKey,
            data
        );

        return data;
    }


    async getWeatherBundleByCity(
        cityName
    ) {
        const current =
            await this
                .getCurrentWeatherByCity(
                    cityName
                );

        const forecast =
            await this
                .getForecastByCoordinates(
                    current.coord.lat,
                    current.coord.lon
                );

        return {
            current,
            forecast
        };
    }


    async getWeatherBundleByCoordinates(
        latitude,
        longitude
    ) {
        const current =
            await this
                .getCurrentWeatherByCoordinates(
                    latitude,
                    longitude
                );

        const forecast =
            await this
                .getForecastByCoordinates(
                    latitude,
                    longitude
                );

        return {
            current,
            forecast
        };
    }
}


window.weatherService =
    new WeatherService();