import { useState } from 'react'

const emptyForm = {
  name: '',
  email: '',
  message: '',
}

function ContactForm() {
  // formData stores what the user is currently typing.
  const [formData, setFormData] = useState(emptyForm)
  // submittedData stores the latest submitted form values.
  const [submittedData, setSubmittedData] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedData(formData)
    setFormData(emptyForm)
  }

  return (
    <section className="contact-card" aria-labelledby="contact-title">
      <header>
        
        <h1 id="contact-title">Contact Form</h1>
        <p className="intro">Fill in the form below. Your latest submitted details will appear underneath.</p>
      </header>

      <form onSubmit={handleSubmit} className="contact-form">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your message"
          rows="5"
          required
        />

        <button type="submit">Submit Details</button>
      </form>

      {submittedData && (
        <section className="submitted-details" aria-live="polite">
          <h2>Submitted Details</h2>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Message:</strong> {submittedData.message}</p>
        </section>
      )}
    </section>
  )
}

export default ContactForm