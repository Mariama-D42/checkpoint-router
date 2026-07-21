import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'

function MovieDescription({ films }) {
  const { id } = useParams()

  const film = films.find(f => f.id === Number(id))

  if (!film) {
    return (
      <Container className="text-center mt-5">
        <h2>Film introuvable</h2>
        <Button as={Link} to="/" variant="secondary" className="mt-3">
          Retour à l'accueil
        </Button>
      </Container>
    )
  }

  return (
    <Container className="py-5 text-center">
      <h1>{film.titre}</h1>

      <img
        src={film.posterURL}
        alt={film.titre}
        style={{
          width: '300px',
          borderRadius: '10px',
          margin: '20px 0'
        }}
      />

      <p style={{ fontSize: '18px' }}>{film.description}</p>

      <div className="d-flex justify-content-center my-4">
        <iframe
          width="700"
          height="400"
          src={film.trailerURL}
          title={film.titre}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>

      <Button as={Link} to="/" variant="warning">
        ← Retour à l'accueil
      </Button>
    </Container>
  )
}

export default MovieDescription