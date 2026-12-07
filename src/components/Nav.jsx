import { useState } from "react";

const API_KEY = "dfd5bcb6"; // Replace with your actual API key

export default function Nav({ onMoviesFound }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  async function handleSearch(event) {
    event.preventDefault();
    setError("");

    if (!query.trim()) {
      onMoviesFound([]);
      setError("Enter a movie title to search.");
      return;
    }

    try {
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query.trim())}`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.Response === "True") {
        onMoviesFound(data.Search);
      } else {
        onMoviesFound([]);
        setError(data.Error || "No movies found.");
      }
    } catch {
      onMoviesFound([]);
      setError("Could not reach OMDb. Check your connection and try again.");
    }
  }

  return (
    <nav>
      <form onSubmit={handleSearch}>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search movies..."
          aria-label="Search movies"
        />
        <button type="submit">Search</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </nav>
  );
}


function Nav({ onMoviesFound, onLoadingChange }) {
  async function searchMovies(searchTerm) {
    onLoadingChange(true);

    try {
      const response = await fetch(/* your OMDb URL */);
      const data = await response.json();

      onMoviesFound(data.Search ?? []);
    } catch (error) {
      console.error("Could not load movies:", error);
      onMoviesFound([]);
    } finally {
      onLoadingChange(false);
    }
  }
}
