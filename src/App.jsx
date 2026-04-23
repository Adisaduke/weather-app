import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastStrip from "./components/ForecastStrip";
import RecentSearches from "./components/RecentSearches";
import LoadingSpinner from "./components/LoadingSpinner";
import useWeather from "./hooks/useWeather";

const App = () => {
  const { currentWeather, forecast, loading, error, getWeatherByCity, getWeatherByLocation } = useWeather();
  const [recentKey, setRecentKey] = useState(0);

  const handleSearch = (city) => {
    getWeatherByCity(city);
    setRecentKey((prev) => prev + 1);
  };

  const handleLocationClick = () => {
    getWeatherByLocation();
  };

  useEffect(() => {
    getWeatherByCity("Lagos");
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <h1>⛅ WeatherNow</h1>
        <p>Real-time weather at your fingertips</p>
      </header>

      <main className="app__main">
        <SearchBar onSearch={handleSearch} onLocationClick={handleLocationClick} />

        <RecentSearches key={recentKey} onSearch={handleSearch} />

        {loading && <LoadingSpinner />}

        {error && !loading && (
          <div className="error-message">
            <p>❌ {error}</p>
          </div>
        )}

        {!loading && !error && currentWeather && (
          <>
            <WeatherCard data={currentWeather} />
            <ForecastStrip data={forecast} />
          </>
        )}
      </main>

      <footer className="app__footer">
        <p>Powered by OpenWeatherMap</p>
      </footer>
    </div>
  );
};

export default App;