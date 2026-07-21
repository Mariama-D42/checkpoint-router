import React from 'react'
import { Card, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function MovieCard({ id, titre, description, posterURL, note }) {
    const etoiles = '⭐'.repeat(Math.round(note / 2))

  return (
    <Card style={{
      width: '220px',
      borderRadius: '16px',
      overflow: 'hidden',
      border: 'none',
      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
      transition: 'transform 0.2s'
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <Card.Img
        variant="top"
        src={posterURL}
        alt={titre}
        style={{ height: '300px', objectFit: 'cover' }}
        onError={e => e.target.src = 'https://via.placeholder.com/220x300?text=No+Image'}
      />
      <Card.Body style={{ padding: '14px' }}>
        <Card.Title style={{ fontSize: '15px', fontWeight: '700' }}>
          {titre}
        </Card.Title>
        <Badge bg="warning" text="dark" className="mb-2">
          ⭐ {note}/10
        </Badge>
        <p style={{ fontSize: '11px' }}>{etoiles}</p>
        <Card.Text style={{ fontSize: '12px', color: '#666', lineHeight: '1.5' }}>
          {description}
        </Card.Text>
        <Button
          as={Link}
          to={`/movie/${id}`}
          variant="warning"
          className="w-100 mt-2"
         >
          Voir les détails
        </Button>
      </Card.Body>
    </Card>
  )
}

export default MovieCard