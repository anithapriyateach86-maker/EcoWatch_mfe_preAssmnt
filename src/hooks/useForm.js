import { useState } from 'react'

export function useForm(initialValues, validationRules) {
  const [values,       setValues]       = useState(initialValues)
  const [errors,       setErrors]       = useState({})
  const [touched,      setTouched]      = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateField = (name, value) => {
    const rules = validationRules[name]
    if (!rules) return ''
    for (const rule of rules) {
      const err = rule(value, values)
      if (err) return err
    }
    return ''
  }

  const validateAll = () => {
    const newErrors = {}
    for (const name of Object.keys(validationRules)) {
      const rules = validationRules[name]
      if (!rules) continue
      for (const rule of rules) {
        const err = rule(values[name])
        if (err) { newErrors[name] = err; break }
      }
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value
    setValues((prev) => ({ ...prev, [name]: newValue }))
    if (touched[name]) {
      const rules = validationRules[name]
      if (rules) {
        let err = ''
        for (const rule of rules) { err = rule(newValue); if (err) break }
        setErrors((prev) => ({ ...prev, [name]: err }))
      }
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (onSubmit) => async (e) => {
    e.preventDefault()
    const allTouched = Object.keys(validationRules).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    setTouched(allTouched)
    if (!validateAll()) return
    setIsSubmitting(true)
    try { await onSubmit(values) } finally { setIsSubmitting(false) }
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }

  return { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset, setValues }
}
