import React from 'react'
import { Link } from 'react-router-dom'

export default function Button({
  children, variant = 'primary', size = 'md',
  to, href, full = false, loading = false,
  disabled = false, onClick, type = 'button',
  className = '', ...rest
}) {
  const cls = ['btn', `btn-${variant}`, `btn-${size}`, full ? 'btn-full' : '', className]
    .filter(Boolean).join(' ')

  const content = loading
    ? <><span className="spinner spinner-sm" />{children}</>
    : children

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>

  if (href) return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>
      {content}
    </a>
  )

  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled || loading} {...rest}>
      {content}
    </button>
  )
}
