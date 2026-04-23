import { useState } from "react";
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchWeatherByCoords,
} from "../services/weatherApi";

const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeatherByCity = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeather(city),
        fetchForecast(city),
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecastData);
      saveToRecentSearches(city);
    } catch (err) {
      setError("City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getWeatherByLocation = async () => {
    setLoading(true);
    setError(null);
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const weatherData = await fetchWeatherByCoords(latitude, longitude);
          const forecastData = await fetchForecast(weatherData.name);
          setCurrentWeather(weatherData);
          setForecast(forecastData);
          saveToRecentSearches(weatherData.name);
        } catch (err) {
          setError("Could not fetch weather for your location.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied.");
        setLoading(false);
      }
    );
  };

  const saveToRecentSearches = (city) => {
    const stored = JSON.parse(localStorage.getItem("recentSearches")) || [];
    const updated = [city, ...stored.filter((c) => c !== city)].slice(0, 5);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  return {
    currentWeather,
    forecast,
    loading,
    error,
    getWeatherByCity,
    getWeatherByLocation,
  };
};

export default useWeather;