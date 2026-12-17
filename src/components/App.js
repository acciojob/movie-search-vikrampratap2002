
import React, { useState } from "react";
import "./../styles/App.css";

const API_KEY = "99eb9fd1";

const App = () => {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const searchMovie = async () => {
    if (!search.trim()) {
      setMovies([]);
      setError("Invalid movie name. Please try again.");
      return;
    }

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else {
        setMovies([]);
        setError("Invalid movie name. Please try again.");
      }

      console.log(data);
    } catch (err) {
      setMovies([]);
      setError("Invalid movie name. Please try again.");
    }
  };

  return (
    <div>
      <h1>Search Movie</h1>

      <input
        type="text"
        placeholder="Enter movie name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchMovie}>
        Search
      </button>

      {error && (
        <p className="error">{error}</p>
      )}

      {movies.map((movie) => (
        <div key={movie.imdbID}>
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
      ))}
    </div>
  );
};

export default App;