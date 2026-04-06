import React, { useState, useEffect } from "react";
import Search from "./Search";
import Forecast from "./Forecast";
import Loader from "./Loader";

const API_KEY = "7ac9f06a482fc1d7bb2816eaec68264b";

function Weather() {
  const [city, setCity] = useState("Chennai");

  const [weather, setWeather] = useState(null);

  const [forecast, setForecast] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (cityName) => {
    setLoading(true);

    setError("");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`,
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();

      setWeather(data);

      fetchForecast(cityName);
    } catch (err) {
      setError("City not found");
    }

    setLoading(false);
  };

  const fetchForecast = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}&units=metric`,
      );

      const data = await res.json();

      setForecast(data.list.slice(0, 5));
    } catch {
      setError("Forecast error");
    }
  };

  return (
    <div className="weatherBox">
      <Search fetchWeather={fetchWeather} />

      {loading && <Loader />}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="card">
          <h2>{weather.name}</h2>

          <h3>{weather.main.temp} °C</h3>

          <p>Humidity: {weather.main.humidity}%</p>

          <p>{weather.weather[0].description}</p>
        </div>
      )}

      <Forecast forecast={forecast} />
    </div>
  );
}

export default Weather;
