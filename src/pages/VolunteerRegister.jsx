import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp }  from '../context/AppContext'
import { useForm } from '../hooks/useForm'
import Button      from '../components/common/Button'
import Card        from '../components/common/Card'
import { required, maxLength, isEmail } from '../utils/validators'
import { generateId } from '../utils/sanitize'

const RULES = {
  name:         [required(), maxLength(80)],
  email:        [required(), isEmail()],
  country:      [required(), maxLength(60)],
  availability: [required('Please select your availability')],
  agreeTerms:   [(v) => v ? '' : 'You must agree to the terms to continue'],
}

const INIT = { name: '', email: '', country: '', availability: '', agreeTerms: false }

export default function VolunteerRegister() {
  const { addVolunteer, incrementVolunteers } = useApp()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const incidentId = searchParams.get('incidentId')
  const [success, setSuccess] = useState(false)

  const { values, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit, reset } = useForm(INIT, RULES)

  const onSubmit = async (formValues) => {
    await new Promise((r) => setTimeout(r, 1000))
    addVolunteer({ id: generateId('VOL'), ...formValues, registeredAt: new Date().toISOString() })
    if (incidentId) incrementVolunteers(incidentId)
    reset()
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  const Err = ({ name }) =>
    touched[name] && errors[name]
      ? <div className="form-error">⚠️ {errors[name]}</div>
      : null

  return (
    <main className="page">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div className="page-header">
          <h1>🤝 Volunteer Registration</h1>
          <p>Join our global network of environmental crisis responders.</p>
        </div>

        {success && (
          <div className="notification-success" style={{ padding: '.875rem 1.25rem', borderRadius: '8px', marginBottom: '1.25rem', fontWeight: 500 }}>
            ✅ Registration submitted! We will reach out within 48 hours.
          </div>
        )}

        <Card>
          <Card.Body>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Full Name <span className="required">*</span></label>
                  <input id="name" name="name" type="text"
                    className={`form-control${touched.name && errors.name ? ' error' : ''}`}
                    placeholder="Your full name"
                    value={values.name} onChange={handleChange} onBlur={handleBlur} />
                  <Err name="name" />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email <span className="required">*</span></label>
                  <input id="email" name="email" type="email"
                    className={`form-control${touched.email && errors.email ? ' error' : ''}`}
                    placeholder="you@org.org"
                    value={values.email} onChange={handleChange} onBlur={handleBlur} />
                  <Err name="email" />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="country">Country <span className="required">*</span></label>
                  <input id="country" name="country" type="text"
                    className={`form-control${touched.country && errors.country ? ' error' : ''}`}
                    placeholder="Your country"
                    value={values.country} onChange={handleChange} onBlur={handleBlur} />
                  <Err name="country" />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="availability">Availability <span className="required">*</span></label>
                  <select id="availability" name="availability"
                    className={`form-control form-select${touched.availability && errors.availability ? ' error' : ''}`}
                    value={values.availability} onChange={handleChange} onBlur={handleBlur}
                  >
                    <option value="">Select…</option>
                    {['Immediate (within 24 h)', 'Within a week', 'Within a month', 'Remote only']
                      .map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <Err name="availability" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-checkbox-item" style={{ maxWidth: 'none' }}>
                  <input type="checkbox" name="agreeTerms"
                    checked={values.agreeTerms}
                    onChange={handleChange} onBlur={handleBlur} />
                  <span style={{ fontSize: '.875rem' }}>
                    I agree to EcoWatch Global's volunteer code of conduct and terms of service.
                  </span>
                </label>
                <Err name="agreeTerms" />
              </div>

              <hr className="divider" />
              <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
                <Button variant="ghost" type="button" onClick={() => navigate(-1)}>Cancel</Button>
                <Button variant="primary" type="submit" loading={isSubmitting}>
                  {isSubmitting ? 'Registering…' : '🤝 Register as Volunteer'}
                </Button>
              </div>

            </form>
          </Card.Body>
        </Card>
      </div>
    </main>
  )
}
