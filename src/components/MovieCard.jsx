export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      {movie.Poster && movie.Poster !== "N/A" ? (
        <img
          className="movie-card__poster"
          src={movie.Poster}
          alt={`Poster for ${movie.Title}`}
        />
      ) : (
        <div className="movie-card__poster movie-card__poster--missing">
          No poster available
        </div>
      )}

      <h2 className="movie-card__title">{movie.Title}</h2>
      <p className="movie-card__year">{movie.Year}</p>
    </article>
  );
}



