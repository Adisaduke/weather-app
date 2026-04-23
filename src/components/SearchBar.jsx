import { useState } from "react";

const SearchBar = ({ onSearch, onLocationClick }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    onSearch(input.trim());
    setInput("");
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search city..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <button className="location-btn" onClick={onLocationClick}>
        📍 Use My Location
      </button>
    </div>
  );
};

export default SearchBar;