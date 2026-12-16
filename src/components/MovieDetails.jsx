import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = "dfd5bcb6";

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovie() {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}`
        );
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error || "Could not find movie details.");
        }
      } catch {
        setError("Could not load movie details.");
      }
    }

    fetchMovie();
  }, [imdbID]);

  if (error) return <p>{error}</p>;
  if (!movie) return <p>Loading movie details...</p>;

  return (
    <main>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <p>{movie.Plot}</p>
      <p>Actors: {movie.Actors}</p>
      <p>Genre: {movie.Genre}</p>
      <p>Rating: {movie.imdbRating}</p>
    </main>
  );
}
