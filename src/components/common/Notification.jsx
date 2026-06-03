import React, { memo } from 'react'
import { useApp } from '../../context/AppContext'

/**
 * REUSABLE COMPONENT — Notification (Toast)
 *
 * Reads `notification` from context and renders it fixed at the bottom-right.
 * Auto-dismissed after 4 s (set by showNotification in AppContext).
 *
 * aria-live="polite" announces changes to screen readers without interrupting.
 */
const Notification = memo(function Notification() {
  const { notification } = useApp()
  if (!notification) return null

  const icons = { success: '✅', error: '❌', info: 'ℹ️' }

  return (
    <div
      className={`notification notification-${notification.type}`}
      role="alert"
      aria-live="polite"
    >
      {icons[notification.type]} {notification.message}
    </div>
  )
})

export default Notification
