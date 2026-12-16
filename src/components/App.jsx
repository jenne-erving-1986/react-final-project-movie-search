import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import MovieDetails from "./MovieDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="/movies/:imdbID" element={<MovieDetails />} />
    </Routes>
  );
}

export default App;

