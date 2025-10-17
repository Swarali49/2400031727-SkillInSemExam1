import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "0dca9414613622a8da2b1852dfc8eeae"; 

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    try {
      setError("");
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather({
        temp: response.data.main.temp,
        humidity: response.data.main.humidity,
        condition: response.data.weather[0].main,
        name: response.data.name,
      });
    } catch (err) {
      setError("City not found. Please try again.");
      setWeather(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-300 to-blue-500 text-white p-4">
      <h1 className="text-4xl font-bold mb-6">🌤️ React Weather App</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2 rounded-lg text-black focus:outline-none"
        />
        <button
          type="submit"
          className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 font-semibold"
        >
          Get Weather
        </button>
      </form>

      {error && <p className="text-red-200 font-semibold">{error}</p>}

      {weather && (
        <div className="bg-white/20 p-6 rounded-2xl shadow-lg text-center backdrop-blur-sm">
          <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
          <p className="text-xl">🌡️ Temperature: {weather.temp}°C</p>
          <p className="text-xl">💧 Humidity: {weather.humidity}%</p>
          <p className="text-xl">☁️ Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
}

export default App;
