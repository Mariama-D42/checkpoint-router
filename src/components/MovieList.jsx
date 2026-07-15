import React from 'react'
import MovieCard from './MovieCard'

function MovieList({ films }) {
  if (!films.length) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', color: '#999' }}>
        <p style={{ fontSize: '48px' }}>🎬</p>
        <p>Aucun film trouvé.</p>
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '24px',
      justifyContent: 'center'
    }}>
      {films.map(film => (
        <MovieCard
          key={film.id}
          {...film}
        />
      ))}
    </div>
  )
}

export default MovieList