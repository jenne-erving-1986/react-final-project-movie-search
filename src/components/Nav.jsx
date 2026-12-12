import { useEffect, useState } from "react";

const API_KEY = "dfd5bcb6";

export default function Nav({ onMoviesFound, onLoadingChange }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  async function searchMovies(searchTerm) {
    setError("");
    onLoadingChange(true);

    try {
      const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`;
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
      setError("Something went wrong while fetching movies.");
    } finally {
      onLoadingChange(false);
    }
  }

  useEffect(() => {
    searchMovies("Avengers");
  }, []);

  async function handleSearch(event) {
    event.preventDefault();

    if (!query.trim()) {
      onMoviesFound([]);
      setError("Enter a movie title to search.");
      return;
    }

    await searchMovies(query.trim());
  }
  
  return (
    <nav>
      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search movies"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p>{error}</p>}
    </nav>
  );
}
