import Layout from './Layout.jsx';
import MovieCard from './MovieCard.jsx';
import Nav from './Nav.jsx';
import Home from './Home.jsx';
import MovieDetails from './MovieDetails.jsx';

function App() {
    return (
        <>
        <Layout />
        
        
        <Nav />
        <MovieCard movie={{ Title: "The Avengers", Year: "2012" }} />
        <MovieDetails />
        </>
    );
}

export default App;
