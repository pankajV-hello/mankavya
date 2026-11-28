import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'
import { POEM_STATUSES } from '../../config'

type Poem = {
  id: string
  title: string
  language: string
  status: string
  updated_at: string
  word_count: number
}

function StatusBadge({ status }: { status: string }) {
  const s = POEM_STATUSES.find(ps => ps.key === status)
  const colorMap: Record<string, string> = {
    muted: 'badge-muted',
    terra: 'badge-terra',
    burgundy: 'badge-burgundy',
  }
  return (
    <span className={`badge ${s ? colorMap[s.color] : 'badge-muted'}`}>
      {s?.label ?? status}
    </span>
  )
}

const SUBMITTED_STATUSES = [
  'submitted', 'initial_review', 'feedback_required',
  'revised', 'editorial_approval', 'anthology_selection', 'published',
]

export default function Submissions() {
  const [poems, setPoems] = useState<Poem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.getPoems()
      .then((data: any) => {
        const all = data.poems ?? data ?? []
        setPoems(all.filter((p: Poem) => SUBMITTED_STATUSES.includes(p.status)))
        setLoading(false)
      })
      .catch((err: any) => {
        setError(err.message ?? 'Failed to load submissions.')
        setLoading(false)
      })
  }, [])

  return (
    <DashboardShell title="Submissions">
      <div className="mb-6">
        <h1 className="font-display text-2xl text-charcoal mb-1">My Submissions</h1>
        <p className="font-serif text-muted text-sm">Poems you have submitted to anthology cycles.</p>
      </div>

      {loading && <p className="font-serif text-muted text-sm">Loading submissions…</p>}
      {error && <p className="form-error">{error}</p>}

      {!loading && !error && poems.length === 0 && (
        <div className="card text-center py-10">
          <p className="font-display text-xl text-charcoal italic mb-2">No submissions yet.</p>
          <p className="font-serif text-muted text-sm mb-6">
            Head to your Library to submit a poem to the current open anthology cycle.
          </p>
          <Link to="/dashboard/library" className="btn-secondary">Go to Library</Link>
        </div>
      )}

      {!loading && poems.length > 0 && (
        <div className="space-y-3">
          {poems.map(poem => (
            <div key={poem.id} className="card flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <Link to={`/dashboard/poems/${poem.id}`} className="font-display text-lg text-charcoal hover:text-burgundy transition-colors truncate">
                    {poem.title || 'Untitled'}
                  </Link>
                  <StatusBadge status={poem.status} />
                </div>
                <div className="flex gap-4 font-sans text-xs text-muted">
                  <span>{poem.language === 'hi' ? 'हिन्दी' : 'English'}</span>
                  <span>{poem.word_count ?? 0} words</span>
                  <span>Updated {new Date(poem.updated_at).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
              {poem.status === 'feedback_required' && (
                <Link to={`/dashboard/poems/${poem.id}`} className="btn-secondary text-sm shrink-0">
                  View Feedback
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
