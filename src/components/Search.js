import React, { useState, useRef } from "react";

function Search({ fetchWeather }) {
  const [city, setCity] = useState("");

  const inputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city === "") return;

    fetchWeather(city);

    setCity("");

    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button>Search</button>
    </form>
  );
}

export default Search;
