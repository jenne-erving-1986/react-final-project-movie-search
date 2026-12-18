import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Footer from "./Footer";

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
    <main className="details__main">
      <h1 className="details__title">{movie.Title}</h1>
      <img src={movie.Poster} className="details__poster" alt={`${movie.Title} poster`} />
      <p className="details__para">{movie.Plot}</p>
      <p className="details__actors">Actors: {movie.Actors}</p>
      <p className="details__genre">Genre: {movie.Genre}</p>
      <p className="details__rating">Rating: {movie.imdbRating}</p>
    </main>
  );
  <Footer />
}
