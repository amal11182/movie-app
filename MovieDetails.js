import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';

function MovieDetails({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    return (
      <div style={{ textAlign: 'center', paddingTop: '50px' }}>
        <p>Movie not found.</p>
        <Button onClick={() => navigate('/')}>⬅ Back to Home</Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '30px' }}>
      <Button variant="secondary" onClick={() => navigate('/')} className="mb-4">
        ⬅ Back to Home
      </Button>

      <h1>{movie.title}</h1>
      <p><strong>⭐ Rating:</strong> {movie.rating}/10</p>
      <p>{movie.description}</p>

      <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, marginTop: '20px' }}>
        <iframe
          src={movie.trailerURL}
          title={`${movie.title} trailer`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%'
          }}
        ></iframe>
      </div>
    </div>
  );
}

export default MovieDetails;
