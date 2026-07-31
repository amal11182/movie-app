import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

function AddMovie({ onAddMovie }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [trailerURL, setTrailerURL] = useState('');
  const [rating, setRating] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !rating) {
      alert('Please provide at least a title and a rating.');
      return;
    }

    onAddMovie({
      title,
      description,
      posterURL: posterURL || 'https://via.placeholder.com/300x260?text=No+Poster',
      trailerURL: trailerURL || '',
      rating: Number(rating)
    });

    setTitle('');
    setDescription('');
    setPosterURL('');
    setTrailerURL('');
    setRating('');
  };

  return (
    <Form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '30px auto' }}>
      <h4>Add a New Movie</h4>
      <Row>
        <Col>
          <Form.Control
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-2"
          />
        </Col>
        <Col>
          <Form.Control
            type="number"
            placeholder="Rating (0-10)"
            min="0"
            max="10"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="mb-2"
          />
        </Col>
      </Row>
      <Form.Control
        type="text"
        placeholder="Poster URL"
        value={posterURL}
        onChange={(e) => setPosterURL(e.target.value)}
        className="mb-2"
      />
      <Form.Control
        type="text"
        placeholder="Trailer embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)"
        value={trailerURL}
        onChange={(e) => setTrailerURL(e.target.value)}
        className="mb-2"
      />
      <Form.Control
        as="textarea"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="mb-2"
      />
      <Button type="submit" variant="primary">Add Movie</Button>
    </Form>
  );
}

export default AddMovie;
// src/data/movies.js
const movies = [
  {
    id: 1,
    title: "Inception",
    image: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 8.8,
    description:
      "A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
    trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
  },
  {
    id: 2,
    title: "Interstellar",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.6,
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
  },
];

export default movies;
