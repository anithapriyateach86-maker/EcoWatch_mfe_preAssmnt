import React, { memo } from 'react'

/**
 * REUSABLE COMPONENT — Badge
 *
 * PERFORMANCE: React.memo prevents re-renders when parent re-renders
 * but props haven't changed. Ideal for list items rendered many times.
 *
 * @param {'critical'|'high'|'medium'|'low'|'active'|'monitoring'|
 *          'contained'|'resolved'|'type'|'region'} variant
 */
const Badge = memo(function Badge({ variant = 'type', children, className = '' }) {
  return (
    <span className={`badge badge-${variant.toLowerCase().replace(' ', '-')} ${className}`}>
      {children}
    </span>
  )
})

export default Badge
