import { useState } from "react";
import Nav from "./components/Nav";
import Home from "./components/Home";

export default function Layout() {
  const [movies, setMovies] = useState([]);

  return (
    <>
      <Nav onMoviesFound={setMovies} />
      <Home movies={movies} />
    </>
  );
}


export default Layout;