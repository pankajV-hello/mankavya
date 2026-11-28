import { useState, useEffect } from 'react'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'

type Cycle = {
  id: string
  title: string
  theme: string | null
  submission_opens: string
  submission_closes: string
  status: 'upcoming' | 'open' | 'closed' | 'published'
  poem_count: number
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
}

export default function Cycles() {
  const [cycles, setCycles] = useState<Cycle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [form, setForm] = useState({ title: '', theme: '', submission_opens: '', submission_closes: '' })
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState('')

  useEffect(() => {
    api.adminCycles()
      .then((data: any) => {
        setCycles(data.cycles ?? data ?? [])
        setLoading(false)
      })
      .catch((err: any) => {
        setError(err.message ?? 'Failed to load cycles.')
        setLoading(false)
      })
  }, [])

  async function createCycle(e: React.FormEvent) {
    e.preventDefault()
    setCreating(true)
    setCreateError('')
    try {
      const data: any = await api.adminCreateCycle(form)
      setCycles(c => [data.cycle, ...c])
      setShowNew(false)
      setForm({ title: '', theme: '', submission_opens: '', submission_closes: '' })
    } catch (err: any) {
      setCreateError(err.message ?? 'Failed to create cycle.')
    } finally {
      setCreating(false)
    }
  }

  return (
    <DashboardShell title="Cycles">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-charcoal mb-1">Publishing Cycles</h1>
          <p className="font-serif text-muted text-sm">Manage anthology submission cycles.</p>
        </div>
        <button className="btn-primary text-sm" onClick={() => setShowNew(s => !s)}>
          {showNew ? 'Cancel' : '+ New Cycle'}
        </button>
      </div>

      {showNew && (
        <form onSubmit={createCycle} className="card mb-8 space-y-4">
          <h3 className="font-sans font-semibold text-sm text-charcoal">New Publishing Cycle</h3>
          <div>
            <label className="form-label" htmlFor="cycle-title">Title</label>
            <input id="cycle-title" type="text" className="input-field" required value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Anthology IV — …" />
          </div>
          <div>
            <label className="form-label" htmlFor="cycle-theme">Theme <span className="text-muted font-normal">(optional)</span></label>
            <input id="cycle-theme" type="text" className="input-field" value={form.theme} onChange={e => setForm(f => ({ ...f, theme: e.target.value }))} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="form-label" htmlFor="cycle-opens">Submissions Open</label>
              <input id="cycle-opens" type="date" className="input-field" required value={form.submission_opens} onChange={e => setForm(f => ({ ...f, submission_opens: e.target.value }))} />
            </div>
            <div>
              <label className="form-label" htmlFor="cycle-closes">Submissions Close</label>
              <input id="cycle-closes" type="date" className="input-field" required value={form.submission_closes} onChange={e => setForm(f => ({ ...f, submission_closes: e.target.value }))} />
            </div>
          </div>
          {createError && <p className="form-error">{createError}</p>}
          <button type="submit" className="btn-primary text-sm" disabled={creating}>
            {creating ? 'Creating…' : 'Create Cycle'}
          </button>
        </form>
      )}

      {loading && <p className="font-serif text-muted text-sm">Loading cycles…</p>}
      {error && <p className="text-burgundy text-sm font-sans">{error}</p>}

      {!loading && (
        <div className="space-y-4">
          {cycles.length === 0 && (
            <div className="card text-center py-8">
              <p className="font-serif text-muted">No publishing cycles yet.</p>
            </div>
          )}
          {cycles.map(cycle => (
            <div key={cycle.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <span className="font-display text-lg text-charcoal italic">{cycle.title}</span>
                  <span className={`badge ${cycle.status === 'open' ? 'badge-terra' : cycle.status === 'published' ? 'badge-burgundy' : 'badge-muted'}`}>
                    {cycle.status}
                  </span>
                </div>
                {cycle.theme && <p className="font-serif text-sm text-muted italic mb-1">{cycle.theme}</p>}
                <p className="font-sans text-xs text-muted">
                  {formatDate(cycle.submission_opens)} – {formatDate(cycle.submission_closes)} · {cycle.poem_count ?? 0} submissions
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
