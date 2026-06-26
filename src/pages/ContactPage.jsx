import { useState } from 'react'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const isValid = Object.values(form).every(value => value.trim() !== '')

    if (!isValid) {
      setError('Please fill in every field before submitting.')
      setSubmitted(false)
      return
    }

    setError('')
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <main className="bg-slate-950 text-slate-100">
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-2xl shadow-slate-950/30">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Contact SkillPath</p>
            <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Send us a message</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">
              Have a question, want to share feedback, or want to explore how SkillPath can help learners? Fill out the form below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-300">
                <span>Name</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-300">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Subject</span>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                placeholder="What would you like to discuss?"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                placeholder="Tell us how we can help."
              />
            </label>
            {error && <p className="text-sm text-rose-400">{error}</p>}
            {submitted && <p className="text-sm text-emerald-400">Thanks! Your message has been received.</p>}
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Submit message
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
