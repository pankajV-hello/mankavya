import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'

type ProfileForm = {
  display_name: string
  pen_name: string
  bio: string
  bio_hindi: string
  location: string
  website: string
  preferred_language: string
}

export default function Profile() {
  const { user, refresh } = useAuth()
  const [form, setForm] = useState<ProfileForm>({
    display_name: (user as any)?.display_name ?? '',
    pen_name: (user as any)?.pen_name ?? '',
    bio: (user as any)?.bio ?? '',
    bio_hindi: (user as any)?.bio_hindi ?? '',
    location: (user as any)?.location ?? '',
    website: (user as any)?.website ?? '',
    preferred_language: (user as any)?.preferred_language ?? 'hi',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await api.updateProfile(form)
      await refresh()
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err: any) {
      setError(err.message ?? 'Failed to save profile.')
    } finally {
      setSaving(false)
    }
  }

  function set(field: keyof ProfileForm, val: string) {
    setForm(f => ({ ...f, [field]: val }))
  }

  return (
    <DashboardShell title="Profile">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl text-charcoal mb-1">Your Profile</h1>
        <p className="font-serif text-muted text-sm mb-8">How you appear to editors and in published anthologies.</p>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="form-label" htmlFor="display-name">Display Name</label>
              <input id="display-name" type="text" className="input-field" value={form.display_name} onChange={e => set('display_name', e.target.value)} />
            </div>
            <div>
              <label className="form-label" htmlFor="pen-name">Pen Name <span className="text-muted font-normal">(optional)</span></label>
              <input id="pen-name" type="text" className="input-field" value={form.pen_name} onChange={e => set('pen_name', e.target.value)} />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="bio">Bio (English)</label>
            <textarea id="bio" className="textarea-field" rows={4} value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Tell us a little about yourself and your writing." />
          </div>

          <div>
            <label className="form-label" htmlFor="bio-hindi">परिचय / Bio (Hindi)</label>
            <textarea id="bio-hindi" className="textarea-field font-devanagari" rows={4} value={form.bio_hindi} onChange={e => set('bio_hindi', e.target.value)} placeholder="अपने बारे में कुछ बताइए…" />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="form-label" htmlFor="location">Location</label>
              <input id="location" type="text" className="input-field" value={form.location} onChange={e => set('location', e.target.value)} placeholder="City, Country" />
            </div>
            <div>
              <label className="form-label" htmlFor="website">Website <span className="text-muted font-normal">(optional)</span></label>
              <input id="website" type="url" className="input-field" value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://" />
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="preferred-lang">Preferred Writing Language</label>
            <select id="preferred-lang" className="select-field" value={form.preferred_language} onChange={e => set('preferred_language', e.target.value)}>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="en">English</option>
            </select>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="flex items-center gap-4">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving…' : 'Save Profile'}
            </button>
            {saved && <span className="font-sans text-sm text-terra">Saved!</span>}
          </div>
        </form>

        <div className="mt-10 pt-8 border-t border-parchment-border">
          <h2 className="font-sans font-semibold text-sm text-charcoal mb-1">Account Email</h2>
          <p className="font-mono text-sm text-muted mb-5">{user?.email}</p>
          <p className="font-serif text-xs text-muted">
            To change your email address, contact <span className="text-burgundy">hello@mankavya.com</span>.
          </p>
        </div>
      </div>
    </DashboardShell>
  )
}
