import MovieCard from "./MovieCard";

export default function Home({ movies = [] }) {
  return (
    <main className="main">
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </main>
  );
}
