import React from 'react'
import Button from '../components/common/Button'

/**
 * PAGE — NotFound  (404 catch-all route)
 *
 * ROUTING: rendered by the wildcard <Route path="*"> in App.jsx.
 * No state or effects needed — purely presentational.
 */
export default function NotFound() {
  return (
    <main className="page">
      <div className="not-found">
        <div className="not-found-code">404</div>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-desc">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-2 flex-center">
          <Button variant="primary"   to="/">🏠 Go Home</Button>
          <Button variant="secondary" to="/report">📋 Report an Incident</Button>
        </div>
      </div>
    </main>
  )
}
