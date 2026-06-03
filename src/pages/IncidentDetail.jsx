import React from 'react'
import { useParams } from 'react-router-dom'
import { useApp }  from '../context/AppContext'
import Badge       from '../components/common/Badge'
import Button      from '../components/common/Button'
import Card        from '../components/common/Card'
import { formatDate } from '../utils/sanitize'

export default function IncidentDetail() {
  const { id }  = useParams()
  const { incidents } = useApp()
  const incident = incidents.find((i) => i.id === id)

  if (!incident) {
    return (
      <div className="page">
        <Card style={{ maxWidth: 560, margin: '2rem auto' }}>
          <Card.Body>
            <div className="error-page">
              <div className="error-icon">🔍</div>
              <h2 className="error-title">Incident Not Found</h2>
              <p className="error-message">No incident with ID "{id}" exists.</p>
              <a href="/" className="btn btn-primary btn-md">Back to Dashboard</a>
            </div>
          </Card.Body>
        </Card>
      </div>
    )
  }

  return (
    <main className="page">
      <div className="incident-detail-hero">
        <div
          className={`severity-bar severity-${incident.severity.toLowerCase()}`}
          style={{ margin: '-2rem -2rem 1.5rem', borderRadius: '20px 20px 0 0', height: '6px' }}
        />

        <h1 className="incident-title">{incident.title}</h1>

        <div className="incident-meta-row">
          <Badge variant={incident.severity.toLowerCase()}>{incident.severity}</Badge>
          <Badge variant="region">📍 {incident.country}</Badge>
          <span className="text-muted text-sm">🤝 {incident.volunteers} volunteer{incident.volunteers !== 1 ? 's' : ''}</span>
          <span className="text-muted text-sm">Reported: {formatDate(incident.date)}</span>
        </div>

        <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>{incident.description}</p>

        <div style={{ marginTop: '1.25rem' }}>
          <Button variant="primary" to={`/volunteer?incidentId=${incident.id}`}>Register as Volunteer</Button>
        </div>
      </div>
    </main>
  )
}
