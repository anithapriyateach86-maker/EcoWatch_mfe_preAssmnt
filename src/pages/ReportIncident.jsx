import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp }  from '../context/AppContext'
import { useForm } from '../hooks/useForm'
import Button      from '../components/common/Button'
import Card        from '../components/common/Card'
import { SEVERITIES } from '../data/seed'
import { required, minLength, maxLength } from '../utils/validators'
import { generateId } from '../utils/sanitize'

const Err = ({ name, touched, errors }) =>
  touched[name] && errors[name]
    ? <div className="form-error">⚠️ {errors[name]}</div>
    : null

const Field = ({ name, label, touched, errors, children }) => (
  <div className="form-group">
    <label className="form-label" htmlFor={name}>
      {label} <span className="required">*</span>
    </label>
    {children}
    <Err name={name} touched={touched} errors={errors} />
  </div>
)

const RULES = {
  title:       [required(), minLength(10), maxLength(100)],
  country:     [required(), minLength(2), maxLength(60)],
  severity:    [required('Select a severity level')],
  description: [required(), minLength(30), maxLength(1000)],
}

const INIT = { title: '', country: '', severity: '', description: '' }

export default function ReportIncident() {
  const { addIncident } = useApp()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState('')
  const timeoutRef = useRef(null)

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset } =
    useForm(INIT, RULES)

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  const onSubmit = async (formValues) => {
    const id = generateId('INC')
    await new Promise((r) => setTimeout(r, 900))

    addIncident({
      id,
      ...formValues,
      date: new Date().toISOString().split('T')[0],
    })

    reset()
    setSuccessMessage(`Incident ${id} reported successfully and live on the dashboard.`)

    timeoutRef.current = window.setTimeout(() => {
      setSuccessMessage('')
    }, 3500)
  }

  const fe = { touched, errors }

  return (
    <main className="page">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div className="page-header">
          <h1>📋 Report an Incident</h1>
          <p>Help the global community by documenting an environmental crisis.</p>
        </div>

        <Card>
          <Card.Body>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

              <Field name="title" label="Incident Title" {...fe}>
                <input
                  id="title" name="title" type="text"
                  className={`form-control${touched.title && errors.title ? ' error' : ''}`}
                  placeholder="e.g. Amazon Wildfire Outbreak Nov 2024"
                  value={values.title}
                  onChange={handleChange} onBlur={handleBlur}
                  maxLength={100}
                />
              </Field>

              <Field name="country" label="Country" {...fe}>
                  <input
                    id="country" name="country" type="text"
                    className={`form-control${touched.country && errors.country ? ' error' : ''}`}
                    placeholder="e.g. Brazil"
                    value={values.country} onChange={handleChange} onBlur={handleBlur}
                  />
                </Field>

              <Field name="severity" label="Severity Level" {...fe}>
                <select
                  id="severity" name="severity"
                  className={`form-control form-select${touched.severity && errors.severity ? ' error' : ''}`}
                  value={values.severity} onChange={handleChange} onBlur={handleBlur}
                >
                  <option value="">Select severity…</option>
                  {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>

              <Field name="description" label="Description" {...fe}>
                <textarea
                  id="description" name="description" rows={4} maxLength={1000}
                  className={`form-control${touched.description && errors.description ? ' error' : ''}`}
                  placeholder="Describe what happened, where, the scale, and current status…"
                  value={values.description} onChange={handleChange} onBlur={handleBlur}
                />
                <div className="form-hint">{values.description.length}/1000 characters · min. 30</div>
              </Field>

              <hr className="divider" />

              <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                <Button variant="ghost" type="button" onClick={() => navigate(-1)}>Cancel</Button>
                <Button variant="primary" type="submit" loading={isSubmitting}>
                  {isSubmitting ? 'Submitting…' : '📋 Submit Report'}
                </Button>
              </div>

              {successMessage && (
                <div className="notification-success" style={{ padding: '.875rem 1.25rem', borderRadius: '8px', marginTop: '1.5rem', fontWeight: 500 }}>
                  ✅ {successMessage}
                </div>
              )}

            </form>
          </Card.Body>
        </Card>
      </div>
    </main>
  )
}
