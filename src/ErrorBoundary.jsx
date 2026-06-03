import React from 'react'
import { Link } from 'react-router-dom'

/**
 * ERROR HANDLING: Class component — only class components can be error boundaries.
 * Catches errors during rendering, in lifecycle methods, and in constructors
 * of any child component tree.
 *
 * Key lifecycle methods:
 *  - static getDerivedStateFromError(error) → triggers re-render with error UI
 *  - componentDidCatch(error, info)          → side-effects (logging, reporting)
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    // In production you would send this to an error-reporting service:
    // logErrorToService(error, errorInfo)
    console.error('[EcoWatch ErrorBoundary]', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page">
          <div className="card" style={{ maxWidth: 600, margin: '2rem auto' }}>
            <div className="card-body error-page">
              <div className="error-icon">⚠️</div>
              <h2 className="error-title">Something went wrong</h2>
              <p className="error-message">
                An unexpected error occurred. Our team has been notified.
              </p>

              {/* Show stack trace only in development */}
              {import.meta.env.DEV && (
                <details style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                  <summary style={{ cursor: 'pointer', color: 'var(--muted)', marginBottom: '.5rem', fontSize: '.875rem' }}>
                    Error details (dev only)
                  </summary>
                  <pre style={{ background: '#fee2e2', padding: '1rem', borderRadius: '8px', fontSize: '.72rem', overflow: 'auto', color: '#b91c1c', whiteSpace: 'pre-wrap' }}>
                    {this.state.error?.toString()}
                    {this.state.errorInfo?.componentStack}
                  </pre>
                </details>
              )}

              <div className="flex gap-2 flex-center">
                <button className="btn btn-primary btn-md" onClick={this.handleReset}>
                  Try Again
                </button>
                <Link to="/" className="btn btn-secondary btn-md" onClick={this.handleReset}>
                  Go to Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
