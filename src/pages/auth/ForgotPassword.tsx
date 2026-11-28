import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { BRAND } from '../../config'
import { api } from '../../lib/api'

export default function ForgotPassword() {
  const [email, setEmail]    = useState('')
  const [sent, setSent]      = useState(false)
  const [error, setError]    = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await api.resetRequest(email)
      setSent(true)
    } catch (err: unknown) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center section-container py-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block font-display text-2xl text-burgundy mb-6">{BRAND.name}</Link>
          <h1 className="font-display text-3xl text-charcoal mb-2">Reset your password</h1>
          <p className="font-sans text-muted text-sm">We'll send you a reset link by email.</p>
        </div>

        {sent ? (
          <div className="text-center card">
            <CheckCircle size={40} className="text-green-600 mx-auto mb-4" />
            <p className="font-sans text-charcoal mb-2">Check your inbox</p>
            <p className="font-sans text-sm text-muted">
              If an account exists for <strong>{email}</strong>, you'll receive a password reset link shortly.
            </p>
            <Link to="/login" className="btn-primary mt-6 inline-flex">Back to Sign In</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <p className="form-error text-sm">{error}</p>}
            <div>
              <label className="form-label">Email Address</label>
              <input type="email" required className="input-field" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3.5" disabled={loading}>
              {loading ? 'Sending…' : 'Send Reset Link'}
            </button>
            <p className="text-center font-sans text-sm text-muted">
              <Link to="/login" className="text-burgundy hover:underline">Back to Sign In</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
