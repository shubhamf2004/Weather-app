import React, { useState } from 'react';
import { FaLocationDot, FaWind} from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { FaCloudMoonRain } from "react-icons/fa";

const API_KEY = "7064dc3d6ba0228709042acc66f50e02"; // Replace with your real API key

export const Weather = () => {
  const [inputCity, setInputCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);

  const getApi = async (e) => {
    e.preventDefault();
    if (!inputCity) return;

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${inputCity}&appid=${API_KEY}`
      );
      const result = await response.json();
      if (result.cod === 200) {
        setWeatherData(result);
      } else {
        setWeatherData(null);
        alert(result.message);
      }
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  const getDate = () => {
    const now = new Date();
    return now.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br bg-[url('./assets/gradient.svg')]  bg-cover bg-center h-64 w-full from-blue-300 to-indigo-400 p-6 text-white">
      
      <div className='flx flex justify-center text-5xl my-4 text-black font-bold'>Weather App</div>
      <form onSubmit={getApi} className="flex flex-col items-center gap-4">
        <div className="flex w-full max-w-md">
          <input
            type="text"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            placeholder="Enter city name"
            className="flex-grow px-6 py-4  border-2 rounded-l-md text-black"
          />
          <button type="submit" className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-700">
           <FaSearch />
          </button>
        </div>
      </form>

      {weatherData ? (
        <div className="mt-10 bg-white bg-opacity-10 backdrop-blur-md rounded-lg p-6 max-w-md mx-auto">
          <div className="flex items-center justify-center gap-2 text-2xl font-semibold">
            <FaLocationDot />
            <span>{weatherData.name}</span>
            <span>({weatherData.sys.country})</span>
          </div>

          <div className="text-center mt-2 text-sm">{getDate()}</div>

          <div className="mt-4 text-center">
            <h3 className="text-xl font-bold">Current Temperature</h3>
            <p className="text-3xl mt-1">{(weatherData.main.temp - 273.15).toFixed(2)}°C</p>
            <p className="text-sm text-gray-200">
              Feels like: {(weatherData.main.feels_like - 273.15).toFixed(2)}°C
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-lg">
            <FaCloudMoonRain />
            <p className="capitalize">{weatherData.weather[0].description}</p>
          </div>

          <div className="mt-4 text-center">
            <div className="flex justify-center items-center gap-2">
              <FaWind />
              <p>Wind Speed: {weatherData.wind.speed} m/s</p>
            </div>
            <p>Direction: {weatherData.wind.deg}°</p>
          </div>
        </div>
      ) : (
        <p className="mt-10 text-center my-4  text-xl">Enter a city to get weather data</p>
      )}
    </div>
  );
};

export default Weather;
