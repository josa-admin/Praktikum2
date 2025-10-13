import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) e.email = 'Enter a valid email'
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length === 0) {
      // Simulate send
      setTimeout(() => setSent(true), 400)
    }
  }

  return (
    <main style={styles.container} id="contact">
      <h1 style={styles.heading}>Contact</h1>

      {sent ? (
        <div style={styles.success}>
          Thanks — I received your message and will reply shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate style={styles.form}>
          <label style={styles.label}>
            Name
            <input
              style={styles.input}
              name="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
            />
            {errors.name && <div style={styles.error}>{errors.name}</div>}
          </label>

          <label style={styles.label}>
            Email
            <input
              style={styles.input}
              name="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
            />
            {errors.email && <div style={styles.error}>{errors.email}</div>}
          </label>

          <label style={styles.label}>
            Message
            <textarea
              style={{ ...styles.input, height: 120 }}
              name="message"
              value={form.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
            />
            {errors.message && <div style={styles.error}>{errors.message}</div>}
          </label>

          <div style={{ marginTop: 12 }}>
            <button style={styles.button} type="submit">
              Send message
            </button>
          </div>
        </form>
      )}
    </main>
  )
}

const styles = {
  container: { padding: 32, maxWidth: 720, margin: '0 auto' },
  heading: { fontSize: 28, marginBottom: 12 },
  form: { display: 'grid', gap: 12 },
  label: { display: 'block', fontSize: 14, color: '#0f172a' },
  input: {
    display: 'block',
    width: '100%',
    padding: '10px 12px',
    marginTop: 8,
    borderRadius: 8,
    border: '1px solid #e2e8f0',
    boxSizing: 'border-box'
  },
  button: {
    background: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '10px 14px',
    borderRadius: 8,
    cursor: 'pointer'
  },
  error: { color: '#dc2626', fontSize: 13, marginTop: 6 },
  success: {
    padding: 20,
    background: '#ecfdf5',
    border: '1px solid #bbf7d0',
    color: '#065f46',
    borderRadius: 8
  }
}
