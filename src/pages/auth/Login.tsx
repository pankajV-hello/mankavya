import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import { BRAND } from '../../config'
import { useAuth } from '../../contexts/AuthContext'

export default function Login() {
  const { login }              = useAuth()
  const navigate               = useNavigate()
  const location               = useLocation()
  const from                   = (location.state as { from?: string })?.from ?? '/dashboard'

  const [email, setEmail]      = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]    = useState(false)
  const [error, setError]      = useState('')
  const [loading, setLoading]  = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (err: unknown) {
      setError((err as Error).message ?? 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center section-container py-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block font-display text-2xl text-burgundy mb-6">{BRAND.name}</Link>
          <h1 className="font-display text-3xl text-charcoal mb-2">Welcome back</h1>
          <p className="font-sans text-muted text-sm">Your words are waiting for you.</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 text-red-700 font-sans text-sm mb-6">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="form-label">Email Address</label>
            <input
              type="email" required autoComplete="email"
              className="input-field" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="form-label mb-0">Password</label>
              <Link to="/forgot-password" className="font-sans text-xs text-burgundy hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'} required autoComplete="current-password"
                className="input-field pr-10" value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Your password"
              />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" onClick={() => setShowPw(p => !p)}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full justify-center py-3.5" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-center font-sans text-sm text-muted mt-8">
          Don't have an account?{' '}
          <Link to="/register" className="text-burgundy hover:underline">Join the community</Link>
        </p>
      </div>
    </div>
  )
}
