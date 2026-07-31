import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import MovieList from './MovieList';
import Filter from './Filter';
import AddMovie from './AddMovie';
import MovieDetails from './MovieDetails';

const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description: "A thief who steals corporate secrets through dream-sharing technology is given a chance to have his criminal history erased if he can plant an idea into a target's subconscious.",
    posterURL: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
    rating: 8.8
  },
  {
    id: 2,
    title: "The Dark Knight",
    description: "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos and test the true nature of heroism.",
    posterURL: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    trailerURL: "https://www.youtube.com/embed/EXeTwQWrcwY",
    rating: 9.0
  },
  {
    id: 3,
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space to ensure humanity's survival as Earth becomes uninhabitable.",
    posterURL: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
    rating: 8.6
  }
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  const handleAddMovie = (newMovie) => {
    const movieWithId = { ...newMovie, id: Date.now() };
    setMovies([...movies, movieWithId]);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === '' || movie.rating >= Number(ratingFilter);
    return matchesTitle && matchesRating;
  });

  return (
    <div style={{ backgroundColor: '#f7f7f7', minHeight: '100vh', paddingBottom: '50px' }}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1 style={{ textAlign: 'center', paddingTop: '30px' }}>🎬 My Movie App</h1>
              <AddMovie onAddMovie={handleAddMovie} />
              <Filter
                titleFilter={titleFilter}
                setTitleFilter={setTitleFilter}
                ratingFilter={ratingFilter}
                setRatingFilter={setRatingFilter}
              />
              <MovieList movies={filteredMovies} />
            </>
          }
        />
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import movies from "./data/movies";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home movies={movies} />} />
        <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
