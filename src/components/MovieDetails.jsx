import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovie() {
      try {
        setLoading(true);
        setError("");

        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        const response = await fetch(
          `https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`
        );
        const data = await response.json();

        if (data.Response === "False") {
          throw new Error(data.Error || "Movie details could not be found.");
        }

        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [id]);

  if (loading) return <p>Loading movie details...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!movie) return null;

  return (
    <main className="movie-details">
      {movie.Poster && movie.Poster !== "N/A" && (
        <img src={movie.Poster} alt={`Poster for ${movie.Title}`} />
      )}

      <section>
        <h1>{movie.Title}</h1>
        <p>{movie.Year} · {movie.Rated} · {movie.Runtime}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>IMDb rating:</strong> {movie.imdbRating}</p>
        <p><strong>Awards:</strong> {movie.Awards}</p>
      </section>
    </main>
  );
}
