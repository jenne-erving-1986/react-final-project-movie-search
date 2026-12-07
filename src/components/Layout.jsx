import { useState } from "react";
import Nav from "./Nav";
import Home from "./Home";

export default function Layout() {
  const [movies, setMovies] = useState([]);
  const [sort, setSort] = useState("all");
  const [loading, setLoading] = useState(false);

  const sortedMovies = [...movies];

  if (sort === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  }
  if (sort === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  }
  if (sort === "newest") {
    sortedMovies.sort((a, b) => parseInt(b.Year, 10) - parseInt(a.Year, 10));
  }
  if (sort === "oldest") {
    sortedMovies.sort((a, b) => parseInt(a.Year, 10) - parseInt(b.Year, 10));
  }

  return (
    <>
      <Nav
        onMoviesFound={setMovies}
        onLoadingChange={setLoading}
      />

      <select value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="all">All</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="a-z">A-Z</option>
        <option value="z-a">Z-A</option>
      </select>

      {loading ? (
        <p role="status">Loading movies...</p>
      ) : (
        <Home movies={sortedMovies} />
      )}
    </>
  );
}


