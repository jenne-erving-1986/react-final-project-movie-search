import { useState } from "react";
import Nav from "./Nav";
import Home from "./Home";

export default function Layout() {
  const [movies, setMovies] = useState([]);

  return (
    <>
      <Nav onMoviesFound={setMovies} />
      <Home movies={movies} />
    </>
  );
}

import { useState } from "react";
import Nav from "./Nav";
import Home from "./Home";

export default function Layout() {
  const [movies, setMovies] = useState([]);
  const [sort, setSort] = useState("all");

  const sortedMovies = [...movies];
  if (sort === "a-z") sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  if (sort === "z-a") sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  if (sort === "newest") sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  if (sort === "oldest") sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));

  return (
    <>
      <Nav onMoviesFound={setMovies} />
      <select value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="all">All</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="a-z">A-Z</option>
        <option value="z-a">Z-A</option>
      </select>
      <Home movies={sortedMovies} />
    </>
  );
}