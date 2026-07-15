import React from 'react'
import { Form, Row, Col } from 'react-bootstrap'

function Filtre({ recherche, setRecherche, noteMin, setNoteMin }) {
  return (
    <div style={{
      background: '#f8f9fa',
      borderRadius: '16px',
      padding: '20px',
      marginBottom: '30px'
    }}>
      <Row className="align-items-end" style={{ gap: '10px' }}>

        {/* Filtre par titre */}
        <Col md={6}>
          <Form.Label style={{ fontWeight: '600', fontSize: '14px' }}>
             Rechercher par titre
          </Form.Label>
          <Form.Control
            type="text"
            placeholder="Ex: Inception..."
            value={recherche}
            onChange={e => setRecherche(e.target.value)}
            style={{ borderRadius: '10px' }}
          />
        </Col>

        {/* Filtre par note */}
        <Col md={4}>
          <Form.Label style={{ fontWeight: '600', fontSize: '14px' }}>
            ⭐ Note minimum : {noteMin}/10
          </Form.Label>
          <Form.Range
            min={0}
            max={10}
            value={noteMin}
            onChange={e => setNoteMin(Number(e.target.value))}
          />
        </Col>

      </Row>
    </div>
  )
}

export default Filtre