import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link
      className="movie-card-link"
      to={`/movies/${movie.imdbID}`}
      aria-label={`View details for ${movie.Title}`}
    >
      <article className="movie-card">
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img
            className="movie-card__poster-placeholder"
            src={movie.Poster}
            alt={`Poster for ${movie.Title}`}
            onError={(event) => {
              event.currentTarget.onerror = null; // Prevent a loop if the fallback also fails
              event.currentTarget.src = "./assets/jennes-logo2.PNG";
            }}
          />
        ) : (
          <div className="movie-card__poster movie-card__poster--missing">
            No poster available
          </div>
        )}

        <h2 className="movie-card__title">{movie.Title}</h2>
        <p className="movie-card__year">{movie.Year}</p>
      </article>
    </Link>
  );
}
