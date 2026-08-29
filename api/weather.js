module.exports = async (req, res) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      message: "Weather API key is not configured."
    });
  }

  const {
    type,
    city,
    lat,
    lon,
    q,
    limit = "5"
  } = req.query;

  let url = "";

  try {
    if (type === "current-city") {
      if (!city) {
        return res.status(400).json({ message: "City is required." });
      }

      url =
        `https://api.openweathermap.org/data/2.5/weather` +
        `?q=${encodeURIComponent(city)}` +
        `&appid=${apiKey}` +
        `&units=metric`;
    }

    else if (type === "current-coordinates") {
      if (!lat || !lon) {
        return res.status(400).json({
          message: "Latitude and longitude are required."
        });
      }

      url =
        `https://api.openweathermap.org/data/2.5/weather` +
        `?lat=${encodeURIComponent(lat)}` +
        `&lon=${encodeURIComponent(lon)}` +
        `&appid=${apiKey}` +
        `&units=metric`;
    }

    else if (type === "forecast") {
      if (!lat || !lon) {
        return res.status(400).json({
          message: "Latitude and longitude are required."
        });
      }

      url =
        `https://api.openweathermap.org/data/2.5/forecast` +
        `?lat=${encodeURIComponent(lat)}` +
        `&lon=${encodeURIComponent(lon)}` +
        `&appid=${apiKey}` +
        `&units=metric`;
    }

    else if (type === "search") {
      if (!q) {
        return res.status(400).json({
          message: "Search query is required."
        });
      }

      url =
        `https://api.openweathermap.org/geo/1.0/direct` +
        `?q=${encodeURIComponent(q)}` +
        `&limit=${encodeURIComponent(limit)}` +
        `&appid=${apiKey}`;
    }

    else {
      return res.status(400).json({
        message: "Invalid request type."
      });
    }

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        message: data.message || "Weather service request failed."
      });
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error("Weather API error:", error);

    return res.status(500).json({
      message: "Unable to fetch weather data."
    });
  }
};