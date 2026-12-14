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
    <nav className="nav">
      <div className="logo">
        <img src="/assets/fes-logo.png" alt="Logo" className="logo__img" />
        <h2 className="logo__title">
          Simplified <span>Flix</span>
        </h2>
      </div>
      <form className="search-form" onSubmit={handleSearch}>
        <div className="search-form__group">
          <input
            type="search"
            className="search-form__input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search movies"
          />
          <button
            type="submit"
            className="search-form__button"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
        </div>
      </form>

      {error && <p>{error}</p>}
    </nav>
  );
}
