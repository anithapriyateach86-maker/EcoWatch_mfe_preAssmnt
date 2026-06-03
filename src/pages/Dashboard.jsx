import React from 'react'
import IncidentList from '../components/incidents/IncidentList'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { incidents } = useApp()

  return (
    <main className="page">
      <div className="hero-banner">
        <h1>EcoWatch Global 🌍</h1>
        <p>
          Environmental crisis monitoring and humanitarian response
          coordination worldwide
        </p>
      </div>

      <section aria-label="Incidents list">
        <IncidentList incidents={incidents} />
      </section>
    </main>
  )
}
