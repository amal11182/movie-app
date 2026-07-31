// src/Home.js
import { Link } from "react-router-dom";

function Home({ movies }) {
  return (
    <div className="home">
      <h1>Movie App</h1>
      <div className="movie-list">
        {movies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
            <div className="movie-card">
              <img src={movie.posterURL} alt={movie.title} />
              <h3>{movie.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;