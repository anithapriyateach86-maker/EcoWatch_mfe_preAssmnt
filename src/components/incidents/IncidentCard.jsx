import React from 'react'
import { useNavigate } from 'react-router-dom'
import Badge from '../common/Badge'
import { formatDate } from '../../utils/sanitize'

export default function IncidentCard({ incident }) {
  const navigate = useNavigate()

  return (
    <article
      className="card incident-card"
      onClick={() => navigate(`/incident/${incident.id}`)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${incident.title}`}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate(`/incident/${incident.id}`)}
    >
      <div className={`severity-bar severity-${incident.severity.toLowerCase()}`} />

      <div className="card-body">
        <div className="incident-card-header">
          <h3 className="incident-card-title">{incident.title}</h3>
        </div>

        <div className="incident-card-meta">
          <Badge variant={incident.severity.toLowerCase()}>{incident.severity}</Badge>
          <Badge variant="region">📍 {incident.country}</Badge>
        </div>

        <p className="incident-card-desc">{incident.description}</p>

        <div className="incident-card-footer">
          <span className="incident-stat">{incident.volunteers} volunteer{incident.volunteers !== 1 ? 's' : ''}</span>
          <span className="incident-stat">{formatDate(incident.date)}</span>
        </div>
      </div>
    </article>
  )
}
