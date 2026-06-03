export const required = (msg = 'This field is required') => (value) => {
  if (value === null || value === undefined)         return msg
  if (typeof value === 'string' && !value.trim())   return msg
  if (Array.isArray(value) && value.length === 0)   return msg
  if (typeof value === 'boolean' && value === false) return msg
  return ''
}

export const minLength = (min, msg) => (value) => {
  if (!value) return ''
  return String(value).trim().length < min ? (msg || `Minimum ${min} characters required`) : ''
}

export const maxLength = (max, msg) => (value) => {
  if (!value) return ''
  return String(value).trim().length > max ? (msg || `Maximum ${max} characters allowed`) : ''
}

export const isEmail = (msg = 'Enter a valid email address') => (value) => {
  if (!value) return ''
  const re = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
  return re.test(String(value).trim()) ? '' : msg
}


