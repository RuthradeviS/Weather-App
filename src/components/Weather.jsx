
import React, { useState } from "react";
import axios from "axios";


const WeatherCard = ({ data }) => {
  if (!data) return null;
  const { name, sys, weather, main, wind } = data;
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold">{name}, {sys?.country}</h2>
        <p className="text-sm text-slate-500">{weather?.[0]?.description}</p>
        <div className="mt-4">
          <div className="text-4xl font-bold">{Math.round(main.temp)}°C</div>
          <div className="text-sm text-slate-600">Feels like {Math.round(main.feels_like)}°C</div>
        </div>
      </div>
      <div className="p-5 border rounded-lg">
        <ul className="space-y-2 text-sm">
          <li>Humidity : {main.humidity}%</li>
          <li>Pressure: {main.pressure} hPa</li>
          <li>Wind Speed: {wind.speed} m/s</li>
          <li>Temp Min/Max: {main.temp_min}°C / {main.temp_max}°C</li>
        </ul>
      </div>
    </div>
  );
}

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  

  const fetchWeather = async (e) => {
    e?.preventDefault();
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setError("");
    setLoading(true);
    setData(null);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=08a42a4273a87e10396d91c29e24021b`;
      const res = await axios.get(url);
      setData(res.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("City not found. Try another name.");
      } else {
        setError("Failed to fetch weather. Check your network or API key.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={fetchWeather} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter city (e.g., London)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 p-3 rounded-lg border focus:outline-none focus:ring"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <div className="mt-4 text-sm text-red-600">{error}</div>}

      <WeatherCard data={data} />
    </div>
  );
}
