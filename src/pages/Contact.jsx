import React, { useState } from 'react'
import FormInput from '../components/contact/FormInput'
import Button from '../components/ui/Button'
import { validators, validateForm } from '../utils/validation'

const validationSchema = {
  name: [validators.required, validators.minLength(2)],
  email: [validators.required, validators.email],
  subject: [validators.required, validators.minLength(5)],
  message: [validators.required, validators.minLength(20)]
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { isValid, errors: validationErrors } = validateForm(form, validationSchema)
    if (!isValid) return setErrors(validationErrors)

    setIsSubmitting(true)
    setTimeout(() => {
      setSent(true)
      setIsSubmitting(false)
    }, 1500)
  }

  const resetForm = () => {
    setSent(false)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  if (sent) {
    return (
      <div className="page contact-page">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Message Sent Successfully!</h2>
          <p>Thank you for contacting us. Our librarian will respond to your inquiry shortly.</p>
          <Button variant="primary" onClick={resetForm}>Send Another Message</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="page contact-page">
      <div className="contact-header">
        <h1>Contact Librarian</h1>
        <p className="contact-subtitle">Have questions or need assistance? We're here to help!</p>
      </div>

      <div className="contact-content">
        <form onSubmit={handleSubmit} className="contact-form">
          <FormInput
            label="Your Name"
            required
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            error={errors.name}
            placeholder="John Doe"
          />
          <FormInput
            label="Email Address"
            type="email"
            required
            value={form.email}
            onChange={e => handleChange('email', e.target.value)}
            error={errors.email}
            placeholder="john@example.com"
          />
          <FormInput
            label="Subject"
            required
            value={form.subject}
            onChange={e => handleChange('subject', e.target.value)}
            error={errors.subject}
            placeholder="What's this about?"
          />
          <FormInput
            label="Message"
            type="textarea"
            required
            value={form.message}
            onChange={e => handleChange('message', e.target.value)}
            error={errors.message}
            placeholder="Please describe your inquiry in detail..."
          />
          <Button type="submit" variant="primary" disabled={isSubmitting} className="submit-button">
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </div>
    </div>
  )
}
