import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Button, Modal, Form } from 'react-bootstrap'
import { Routes, Route } from 'react-router-dom'
import MovieList from './components/MovieList'
import MovieDescription from './components/MovieDescription'
import Filtre from './components/Filtre'
import moviesData from './movies'

function App() {
  // ── State ──
  const [films, setFilms] = useState(moviesData)
  const [recherche, setRecherche] = useState('')
  const [noteMin, setNoteMin] = useState(0)
  const [showModal, setShowModal] = useState(false)

  // ── Nouveau film ──
  const [nouveauFilm, setNouveauFilm] = useState({
    titre: '',
    description: '',
    posterURL: '',
    trailerURL: '',
    note: 5
  })

  // ── Filtrage ──
  const filmsFiltres = films.filter(
    film =>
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

    setNouveauFilm({
      titre: '',
      description: '',
      posterURL: '',
      trailerURL: '',
      note: 5
    })

    setShowModal(false)
  }

  return (
    <>
      {/* HEADER */}
      <div
        style={{
          background: 'linear-gradient(135deg, #5c5c77, #1a1a2e)',
          color: 'white',
          textAlign: 'center',
          padding: '40px 20px'
        }}
      >
        <h1
          style={{
            fontFamily: 'Georgia, serif',
            fontSize: '3rem',
            color: '#f5c518'
          }}
        >
          🎬 Cinéma
        </h1>

        <p style={{ color: '#ccc' }}>
          Vos films préférés en un coup d'œil
        </p>
      </div>

      <Container className="py-4">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Filtre
                  recherche={recherche}
                  setRecherche={setRecherche}
                  noteMin={noteMin}
                  setNoteMin={setNoteMin}
                />

                <div
                  style={{
                    textAlign: 'center',
                    marginBottom: '30px'
                  }}
                >
                  <Button
                    variant="warning"
                    onClick={() => setShowModal(true)}
                  >
                    Ajouter un film
                  </Button>

                  <span
                    style={{
                      marginLeft: '15px',
                      color: '#666'
                    }}
                  >
                    {filmsFiltres.length} film(s)
                  </span>
                </div>

                <MovieList films={filmsFiltres} />
              </>
            }
          />

          <Route
            path="/movie/:id"
            element={<MovieDescription films={films} />}
          />
        </Routes>
      </Container>

      {/* MODAL */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Ajouter un film</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Titre</Form.Label>

              <Form.Control
                type="text"
                value={nouveauFilm.titre}
                onChange={e =>
                  setNouveauFilm({
                    ...nouveauFilm,
                    titre: e.target.value
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>

              <Form.Control
                as="textarea"
                rows={3}
                value={nouveauFilm.description}
                onChange={e =>
                  setNouveauFilm({
                    ...nouveauFilm,
                    description: e.target.value
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>URL du poster</Form.Label>

              <Form.Control
                type="text"
                value={nouveauFilm.posterURL}
                onChange={e =>
                  setNouveauFilm({
                    ...nouveauFilm,
                    posterURL: e.target.value
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>URL de la bande-annonce</Form.Label>

              <Form.Control
                type="text"
                placeholder="https://www.youtube.com/embed/..."
                value={nouveauFilm.trailerURL}
                onChange={e =>
                  setNouveauFilm({
                    ...nouveauFilm,
                    trailerURL: e.target.value
                  })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Note : {nouveauFilm.note}/10
              </Form.Label>

              <Form.Range
                min={0}
                max={10}
                value={nouveauFilm.note}
                onChange={e =>
                  setNouveauFilm({
                    ...nouveauFilm,
                    note: e.target.value
                  })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
          >
            Annuler
          </Button>

          <Button
            variant="warning"
            onClick={ajouterFilm}
          >
            Ajouter
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default App