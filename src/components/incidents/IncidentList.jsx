import React from 'react'
import IncidentCard from './IncidentCard'

export default function IncidentList({ incidents }) {
  if (incidents.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📭</div>
        <h3>No incidents found</h3>
        <p>There are no incidents to display for this selection.</p>
      </div>
    )
  }

  return (
    <div className="grid-auto">
      {incidents.map((incident) => (
        <IncidentCard key={incident.id} incident={incident} />
      ))}
    </div>
  )
}
