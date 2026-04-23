import { useState, useEffect } from "react";

const RecentSearches = ({ onSearch }) => {
  const [recentSearches, setRecentSearches] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("recentSearches")) || [];
    setRecentSearches(stored);
  }, []);

  if (recentSearches.length === 0) return null;

  const handleClear = () => {
    localStorage.removeItem("recentSearches");
    setRecentSearches([]);
  };

  return (
    <div className="recent-searches">
      <div className="recent-searches__header">
        <h4>Recent Searches</h4>
        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>
      <div className="recent-searches__items">
        {recentSearches.map((city) => (
          <button
            key={city}
            className="recent-item"
            onClick={() => onSearch(city)}
          >
            🕐 {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;