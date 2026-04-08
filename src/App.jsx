import React, { useState } from "react";

const App = () => {
  const apiKey = "8aa0a7354a4df959ca48bdcd2f56bf58";

  const [input, setinput] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  function fetchInput(e) {
    setinput(e.target.value);
  }

  async function renderOutput() {
    try {
      const data = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${apiKey}&units=metric`,
      );

      const response = await data.json();
      setinput("");
      if (response.cod !== 200) {
        setError(response.message);
        setWeather(null);
      } else {
        setError(null);
        setWeather(response);
      }
    } catch (error) {
      setError("Network Error");
      setWeather(null);
    }
  }

  return (
    <div className="bg-gray-600 h-screen text-white  p-10  ">
      <header className="flex  gap-10  justify-center">
        <label htmlFor="input">City Name</label>
        <input
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              renderOutput();
            }
          }}
          value={input}
          onChange={(e) => {
            fetchInput(e);
          }}
          className="px-1 text-black bg-white h-10"
          type="text"
          id="input"
        />
        <button
          onClick={() => renderOutput()}
          className=" h-9 text-black px-2 py-1 bg-amber-400 rounded-2xl active:scale-95 hover:bg-amber-300 hover:cursor-pointer"
        >
          Check
        </button>
      </header>

      {error && (
        <p className="text-red-500 text-center text-xl m-20 ">{error}</p>
      )}

      {weather && (
        <div className="bg- text-black m-20 px-10 py-6  bg-gray-800">
          <div className="flex flex-col gap-2 text-2xl bg-gray-900 p-6 rounded-2xl shadow-lg text-white">
            <h1 className="text-3xl font-bold">
              {weather.name}, {weather.sys.country}
            </h1>

            <h2>🌡️ Temp: {weather.main.temp}°C</h2>

            <h3>🤔 Feels Like: {weather.main.feels_like}°C</h3>

            <h3>➡️ Weather: {weather.weather[0].main}</h3>

            <p className="capitalize">
              ➡️ Description: {weather.weather[0].description}
            </p>

            <p>💧 Humidity: {weather.main.humidity}%</p>

            <p>🌬️ Wind: {weather.wind.speed} m/s</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
