import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Button, Modal, Form } from 'react-bootstrap'
import MovieList from './components/MovieList'
import Filtre from './components/Filtre'
import moviesData from './movies'

function App() {
  // ── State ──
  const [films, setFilms] = useState(moviesData)
  const [recherche, setRecherche] = useState('')
  const [noteMin, setNoteMin] = useState(0)
  const [showModal, setShowModal] = useState(false)

  // ── State nouveau film ──
  const [nouveauFilm, setNouveauFilm] = useState({
    titre: '',
    description: '',
    posterURL: '',
    note: 5
  })

  // ── Filtrage ──
  const filmsFiltres = films.filter(film =>
    film.titre.toLowerCase().includes(recherche.toLowerCase()) &&
    film.note >= noteMin
  )

  // ── Ajouter un film ──
  const ajouterFilm = () => {
    if (!nouveauFilm.titre) return
    const film = {
      ...nouveauFilm,
      id: Date.now(),
      note: Number(nouveauFilm.note)
    }
    setFilms([...films, film])
    setNouveauFilm({ titre: '', description: '', posterURL: '', note: 5 })
    setShowModal(false)
  }

  return (
    <>
      {/* ── HEADER ── */}
      <div style={{
        background: 'linear-gradient(135deg, #5c5c77, #1a1a2e)',
        color: 'white',
        textAlign: 'center',
        padding: '40px 20px'
      }}>
        <h1 style={{
          fontFamily: 'Georgia, serif',
          fontSize: '3rem',
          color: '#f5c518',
          marginBottom: '8px'
        }}>
           Cinéma
        </h1>
        <p style={{ color: '#888' }}>Vos films préférés en un coup d'œil</p>
      </div>

      <Container className="py-4">

        {/* ── FILTRE ── */}
        <Filtre
          recherche={recherche}
          setRecherche={setRecherche}
          noteMin={noteMin}
          setNoteMin={setNoteMin}
        />

        {/* ── BOUTON AJOUTER ── */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <Button
            variant="warning"
            onClick={() => setShowModal(true)}
            style={{
              borderRadius: '20px',
              padding: '10px 30px',
              fontWeight: '600',
              color: '#000'
            }}
          >
             Ajouter un film
          </Button>
          <span style={{ marginLeft: '16px', color: '#888', fontSize: '14px' }}>
            {filmsFiltres.length} film(s) trouvé(s)
          </span>
        </div>

        {/* ── LISTE ── */}
        <MovieList films={filmsFiltres} />

      </Container>

      {/* ── MODAL AJOUT ── */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>🎬 Ajouter un film</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Titre</Form.Label>
              <Form.Control
                type="text"
                placeholder="Titre du film"
                value={nouveauFilm.titre}
                onChange={e => setNouveauFilm({ ...nouveauFilm, titre: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Description du film"
                value={nouveauFilm.description}
                onChange={e => setNouveauFilm({ ...nouveauFilm, description: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>URL du poster</Form.Label>
              <Form.Control
                type="text"
                placeholder="https://..."
                value={nouveauFilm.posterURL}
                onChange={e => setNouveauFilm({ ...nouveauFilm, posterURL: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Note : {nouveauFilm.note}/10</Form.Label>
              <Form.Range
                min={0}
                max={10}
                value={nouveauFilm.note}
                onChange={e => setNouveauFilm({ ...nouveauFilm, note: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Annuler
          </Button>
          <Button variant="warning" onClick={ajouterFilm} style={{ color: '#000' }}>
            Ajouter ➕
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default App