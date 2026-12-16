
import React, { useState } from "react";
import './../styles/App.css';

const API_KEY = "4131d29f";

const App = () => {

  const [search, setSearch] = useState("");
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  const searchMovie = async () => {

    if (!search.trim()) {
      setMovie(null);
      setError("Invalid movie name. Please try again.");
      return;
    }

    try {

      const response = await fetch(
        `https://www.omdbapi.com/?t=${encodeURIComponent(search)}&apikey=${API_KEY}`
      );

      const data = await response.json();

      if (data.Response === "True") {

        setMovie(data);
        setError("");

      } else {

        setMovie(null);
        setError("Invalid movie name. Please try again.");

      }

      console.log(data);

    } catch (err) {

      setMovie(null);
      setError("Invalid movie name. Please try again.");

    }
  };

  return (
    <div>

      <h1>Movie Search</h1>

      <input
        type="text"
        placeholder="Enter movie name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchMovie}>
        Search
      </button>

      {movie && (
        <div>

          <h2>
            {movie.Title} ({movie.Year})
          </h2>

          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://placehold.co/300x450?text=No+Poster"
            }
            alt={movie.Title}
            width="300"
          />

        </div>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

    </div>
  );
};

export default App;
