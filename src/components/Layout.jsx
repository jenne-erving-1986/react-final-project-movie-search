import { useState } from "react";
import Nav from "./Nav";
import Home from "./Home";
import Footer from "./Footer";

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

      <select className="sort-select" value={sort} onChange={(event) => setSort(event.target.value)}>
        <option value="all">All</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="a-z">A-Z</option>
        <option value="z-a">Z-A</option>
      </select>

      {loading ? (
        <div className="movies-grid">
  {Array.from({ length: 6 }, (_, index) => (
    <div className="movie-card" key={index}>
      <div className="movie-card__img--skeleton" />
      <div className="movie-card__title--skeleton" />
      <div className="movie-card__year--skeleton" />
    </div>
  ))}
</div>
      ) : (
        <Home movies={sortedMovies} />
      )}
      <Footer />
    </>
  );
}


