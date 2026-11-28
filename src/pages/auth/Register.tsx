import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import { BRAND, LANGUAGES } from '../../config'
import { api } from '../../lib/api'

type Step = 'details' | 'preferences' | 'consent'

interface FormData {
  fullName: string; penName: string; email: string; username: string
  password: string; confirmPassword: string; phone: string; city: string
  state: string; country: string; bio: string; preferredLanguage: string
  isPublic: boolean; consentTerms: boolean; consentPrivacy: boolean; consentCopyright: boolean
}

const INITIAL: FormData = {
  fullName: '', penName: '', email: '', username: '', password: '', confirmPassword: '',
  phone: '', city: '', state: '', country: 'India', bio: '', preferredLanguage: 'hi',
  isPublic: true, consentTerms: false, consentPrivacy: false, consentCopyright: false,
}

export default function Register() {
  const [step, setStep]       = useState<Step>('details')
  const [form, setForm]       = useState<FormData>(INITIAL)
  const [errors, setErrors]   = useState<Partial<FormData & { general: string }>>({})
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)
  const navigate              = useNavigate()

  const set = (field: keyof FormData, val: string | boolean) =>
    setForm(p => ({ ...p, [field]: val }))

  function validateStep1(): boolean {
    const e: typeof errors = {}
    if (!form.fullName.trim())    e.fullName = 'Full name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email'
    if (!form.username.match(/^[a-z0-9_]{3,30}$/)) e.username = 'Username: 3-30 chars, lowercase letters, numbers, underscores'
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateStep3(): boolean {
    const e: typeof errors = {}
    if (!form.consentTerms)    e.consentTerms    = 'You must accept the Terms & Conditions' as never
    if (!form.consentPrivacy)  e.consentPrivacy  = 'You must accept the Privacy Policy' as never
    if (!form.consentCopyright) e.consentCopyright = 'You must acknowledge copyright ownership' as never
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit() {
    if (!validateStep3()) return
    setLoading(true)
    try {
      await api.register(form)
      setDone(true)
    } catch (err: unknown) {
      setErrors({ general: (err as Error).message })
    } finally {
      setLoading(false)
    }
  }

  if (done) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center section-container py-16">
        <div className="max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 mb-6">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h2 className="font-display text-2xl text-charcoal mb-4">Welcome to {BRAND.name}!</h2>
          <p className="font-sans text-muted leading-relaxed mb-6">
            Your account has been created. Please check your email to verify your address
            before you can begin writing.
          </p>
          <Link to="/login" className="btn-primary">Go to Sign In</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="section-container py-12 md:py-16">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-block font-display text-2xl text-burgundy mb-6">{BRAND.name}</Link>
          <h1 className="font-display text-3xl text-charcoal mb-2">Join the Community</h1>
          <p className="font-sans text-muted text-sm">Begin your journey as a published poet.</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {(['details', 'preferences', 'consent'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-6 h-6 flex items-center justify-center text-xs font-sans font-medium border transition-colors ${
                step === s ? 'bg-burgundy text-ivory border-burgundy' :
                i < (['details', 'preferences', 'consent'] as Step[]).indexOf(step)
                  ? 'bg-burgundy/20 text-burgundy border-burgundy/20'
                  : 'bg-parchment text-muted border-parchment-border'
              }`}>{i + 1}</div>
              <span className="font-sans text-xs text-muted capitalize hidden sm:inline">{s}</span>
              {i < 2 && <div className="flex-1 h-px bg-parchment-border" />}
            </div>
          ))}
        </div>

        {errors.general && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 text-red-700 font-sans text-sm mb-6">
            <AlertCircle size={16} /> {errors.general}
          </div>
        )}

        {/* Step 1: Account Details */}
        {step === 'details' && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Full Name *</label>
                <input className="input-field" value={form.fullName} onChange={e => set('fullName', e.target.value)} placeholder="Your full name" />
                {errors.fullName && <p className="form-error">{errors.fullName}</p>}
              </div>
              <div>
                <label className="form-label">Pen Name / Poet Name</label>
                <input className="input-field" value={form.penName} onChange={e => set('penName', e.target.value)} placeholder="Optional" />
              </div>
            </div>
            <div>
              <label className="form-label">Email Address *</label>
              <input type="email" className="input-field" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
            <div>
              <label className="form-label">Username *</label>
              <input className="input-field" value={form.username} onChange={e => set('username', e.target.value.toLowerCase())} placeholder="your_username" />
              <p className="form-hint">3–30 characters. Used in your public poet URL.</p>
              {errors.username && <p className="form-error">{errors.username}</p>}
            </div>
            <div>
              <label className="form-label">Password *</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className="input-field pr-10" value={form.password} onChange={e => set('password', e.target.value)} placeholder="At least 8 characters" />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" onClick={() => setShowPw(p => !p)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="form-error">{errors.password}</p>}
            </div>
            <div>
              <label className="form-label">Confirm Password *</label>
              <input type="password" className="input-field" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} placeholder="Repeat your password" />
              {errors.confirmPassword && <p className="form-error">{errors.confirmPassword}</p>}
            </div>
            <button type="button" className="btn-primary w-full justify-center" onClick={() => validateStep1() && setStep('preferences')}>
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Preferences */}
        {step === 'preferences' && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">City</label>
                <input className="input-field" value={form.city} onChange={e => set('city', e.target.value)} placeholder="Optional" />
              </div>
              <div>
                <label className="form-label">Country</label>
                <input className="input-field" value={form.country} onChange={e => set('country', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="form-label">Phone Number</label>
              <input type="tel" className="input-field" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="Optional" />
            </div>
            <div>
              <label className="form-label">Preferred Writing Language</label>
              <select className="select-field" value={form.preferredLanguage} onChange={e => set('preferredLanguage', e.target.value)}>
                {LANGUAGES.filter(l => l.active).map(l => (
                  <option key={l.code} value={l.code}>{l.label} — {l.labelEn}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Short Biography</label>
              <textarea className="textarea-field" rows={3} value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="A few words about yourself and your poetry (optional)" />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="isPublic" checked={form.isPublic} onChange={e => set('isPublic', e.target.checked)} className="accent-burgundy w-4 h-4" />
              <label htmlFor="isPublic" className="font-sans text-sm text-charcoal cursor-pointer">
                Make my profile visible to other poets and visitors
              </label>
            </div>
            <div className="flex gap-3">
              <button type="button" className="btn-secondary flex-1 justify-center" onClick={() => setStep('details')}>Back</button>
              <button type="button" className="btn-primary flex-1 justify-center" onClick={() => setStep('consent')}>Continue</button>
            </div>
          </div>
        )}

        {/* Step 3: Consent */}
        {step === 'consent' && (
          <div className="space-y-5">
            <div className="card bg-parchment/50 space-y-4">
              <p className="font-sans text-sm text-muted leading-relaxed">
                Before joining, please read and acknowledge the following:
              </p>
              {[
                {
                  id: 'terms', field: 'consentTerms' as const,
                  label: <>I have read and agree to the <Link to="/terms" target="_blank" className="text-burgundy underline">Terms and Conditions</Link></>,
                },
                {
                  id: 'privacy', field: 'consentPrivacy' as const,
                  label: <>I have read and agree to the <Link to="/privacy" target="_blank" className="text-burgundy underline">Privacy Policy</Link></>,
                },
                {
                  id: 'copyright', field: 'consentCopyright' as const,
                  label: 'I confirm that I am the original author of any poetry I submit and that I retain full copyright ownership of my work. Joining this platform does not transfer my copyright to anyone.',
                },
              ].map(item => (
                <div key={item.id} className="flex items-start gap-3">
                  <input
                    type="checkbox" id={item.id}
                    checked={form[item.field] as boolean}
                    onChange={e => set(item.field, e.target.checked)}
                    className="accent-burgundy w-4 h-4 mt-0.5 flex-shrink-0"
                  />
                  <label htmlFor={item.id} className="font-sans text-sm text-charcoal cursor-pointer leading-relaxed">
                    {item.label}
                  </label>
                </div>
              ))}
            </div>

            {(errors.consentTerms || errors.consentPrivacy || errors.consentCopyright) && (
              <p className="form-error">Please accept all required agreements to continue.</p>
            )}

            <div className="flex gap-3">
              <button type="button" className="btn-secondary flex-1 justify-center" onClick={() => setStep('preferences')}>Back</button>
              <button type="button" className="btn-primary flex-1 justify-center" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Creating account…' : 'Create My Account'}
              </button>
            </div>
          </div>
        )}

        <p className="text-center font-sans text-sm text-muted mt-8">
          Already have an account? <Link to="/login" className="text-burgundy hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
