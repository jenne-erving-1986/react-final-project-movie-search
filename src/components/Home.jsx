export default function Home({ movies }) {
  return (
    <main>
      <div className="movie-grid">
        {movies.map((movie) => (
          <article key={movie.imdbID} className="movie-card">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "/placeholder.png"
              }
              alt={`${movie.Title} poster`}
            />
            <h2>{movie.Title}</h2>
            <p>{movie.Year}</p>
          </article>
        ))}
      </div>
    </main>
  );
}


export default Home;