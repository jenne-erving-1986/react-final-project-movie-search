import React from 'react';
import Nav from '/components/Nav.jsx';
import Home from '/components/Home.jsx';
import Layout from '/components/Layout.jsx';
import './App.css'; 
import MovieCard from './components/MovieCard.jsx';
import MovieDetails from './components/MovieDetails.jsx';



function App() {
    return (
        <div>
            <Nav />

            <h1>Movie Search</h1>
            <Home />
            <Layout />
            <MovieCard />
            <MovieDetails />
        </div>
    )
}

export default App;