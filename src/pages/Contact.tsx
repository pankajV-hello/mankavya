import { useState } from 'react'
import { Mail, MessageSquare, BookOpen } from 'lucide-react'
import { BRAND } from '../config'

type FormState = 'idle' | 'sending' | 'sent' | 'error'

const TOPICS = [
  { value: 'general', label: 'General enquiry' },
  { value: 'submission', label: 'Submission & editorial' },
  { value: 'technical', label: 'Technical support' },
  { value: 'copyright', label: 'Copyright & permissions' },
  { value: 'press', label: 'Press & media' },
]

export default function Contact() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', topic: 'general', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Please enter a valid email address.'
    if (!form.message.trim() || form.message.trim().length < 20) e.message = 'Please write at least 20 characters.'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setFormState('sending')
    // Simulate send — real implementation sends to /api/contact
    setTimeout(() => setFormState('sent'), 1200)
  }

  return (
    <div className="animate-fade-in">
      <section className="section-container py-20">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-5">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-charcoal leading-[1.15] mb-5">
            We'd love to hear from you.
          </h1>
          <p className="font-serif text-lg text-muted leading-relaxed mb-10">
            Whether you have a question about submissions, need technical help, or just want to say something —
            we read every message.
          </p>

          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            <div className="card text-center">
              <Mail className="text-burgundy mx-auto mb-2" size={20} />
              <p className="font-sans font-semibold text-sm text-charcoal mb-1">Email</p>
              <p className="font-mono text-xs text-muted select-all">{BRAND.email}</p>
            </div>
            <div className="card text-center">
              <MessageSquare className="text-burgundy mx-auto mb-2" size={20} />
              <p className="font-sans font-semibold text-sm text-charcoal mb-1">Instagram</p>
              <p className="font-mono text-xs text-muted">{BRAND.social.instagram}</p>
            </div>
            <div className="card text-center">
              <BookOpen className="text-burgundy mx-auto mb-2" size={20} />
              <p className="font-sans font-semibold text-sm text-charcoal mb-1">Submissions</p>
              <p className="font-serif text-xs text-muted">Via poet dashboard</p>
            </div>
          </div>

          {formState === 'sent' ? (
            <div className="card text-center py-10">
              <p className="font-display text-2xl text-burgundy mb-3 italic">Thank you.</p>
              <p className="font-serif text-muted">We've received your message and will reply within 48 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label" htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="input-field"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    autoComplete="name"
                  />
                  {errors.name && <p className="form-error">{errors.name}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="input-field"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    autoComplete="email"
                  />
                  {errors.email && <p className="form-error">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label className="form-label" htmlFor="contact-topic">Topic</label>
                <select
                  id="contact-topic"
                  className="select-field"
                  value={form.topic}
                  onChange={e => setForm(f => ({ ...f, topic: e.target.value }))}
                >
                  {TOPICS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className="textarea-field"
                  rows={6}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>
              <button type="submit" className="btn-primary" disabled={formState === 'sending'}>
                {formState === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
