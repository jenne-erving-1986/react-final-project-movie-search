export default function Home({ movies }) {
  return (
    <main className="main">
      <div className="movies-grid">
        {movies.map((movie) => (
          <article key={movie.imdbID} className="movie-card">
            <img
              className="movie-card__img"
              src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
              alt={`${movie.Title} poster`}
            />
            <h2 className="movie-card__title">{movie.Title}</h2>
            <p className="movie-card__year">{movie.Year}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
