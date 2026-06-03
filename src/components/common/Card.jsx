import React from 'react'

export default function Card({ children, className = '', onClick, style }) {
  return (
    <div
      className={`card ${className}`}
      onClick={onClick}
      style={style}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => (e.key === 'Enter' || e.key === ' ') && onClick(e) : undefined}
    >
      {children}
    </div>
  )
}

Card.Header = function CardHeader({ children, className = '' }) {
  return <div className={`card-header ${className}`}>{children}</div>
}
Card.Body = function CardBody({ children, className = '', style }) {
  return <div className={`card-body ${className}`} style={style}>{children}</div>
}
Card.Footer = function CardFooter({ children, className = '' }) {
  return <div className={`card-footer ${className}`}>{children}</div>
}
