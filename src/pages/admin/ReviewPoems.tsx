import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, MessageSquare, RefreshCw, Eye, ArrowLeft } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'
import { POEM_STATUSES } from '../../config'

interface AdminPoem {
  id: string; title: string; content: string; language: string; status: string
  full_name: string; pen_name: string | null; username: string; updated_at: string; line_count: number
}

type ReviewAction = 'initial_review' | 'feedback_required' | 'editorial_approval' | 'anthology_selection'

export default function ReviewPoems() {
  const [searchParams]            = useSearchParams()
  const [poems, setPoems]         = useState<AdminPoem[]>([])
  const [selected, setSelected]   = useState<AdminPoem | null>(null)
  const [statusFilter, setStatus] = useState(searchParams.get('status') ?? 'submitted')
  const [loading, setLoading]     = useState(true)
  const [feedback, setFeedback]   = useState('')
  const [reviewing, setReviewing] = useState(false)

  useEffect(() => {
    setLoading(true)
    api.adminPoems(statusFilter)
      .then((data: unknown) => setPoems((data as { poems: AdminPoem[] }).poems))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [statusFilter])

  async function review(newStatus: ReviewAction) {
    if (!selected) return
    setReviewing(true)
    try {
      await api.adminReviewPoem(selected.id, { newStatus, feedback, commentType: 'editorial' })
      setPoems(ps => ps.filter(p => p.id !== selected.id))
      setSelected(null)
      setFeedback('')
    } catch (err: unknown) {
      alert((err as Error).message)
    } finally {
      setReviewing(false)
    }
  }

  return (
    <DashboardShell>
      <div className="flex h-full">
        {/* Poem list */}
        <div className={`flex flex-col ${selected ? 'hidden lg:flex lg:w-80 xl:w-96' : 'flex-1'} border-r border-parchment-border`}>
          <div className="p-4 border-b border-parchment-border bg-parchment/30">
            <h2 className="font-display text-lg text-charcoal mb-3">Review Queue</h2>
            <select
              className="select-field text-sm"
              value={statusFilter}
              onChange={e => { setStatus(e.target.value); setSelected(null) }}
            >
              {POEM_STATUSES.filter(s => s.key !== 'draft').map(s => (
                <option key={s.key} value={s.key}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-4 space-y-2">
                {[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-parchment animate-pulse border border-parchment-border" />)}
              </div>
            ) : poems.length === 0 ? (
              <div className="p-8 text-center font-serif text-muted">No poems in this queue.</div>
            ) : (
              <div className="divide-y divide-parchment-border">
                {poems.map(poem => (
                  <button
                    key={poem.id}
                    onClick={() => setSelected(poem)}
                    className={`w-full text-left p-4 hover:bg-parchment transition-colors ${selected?.id === poem.id ? 'bg-parchment/80 border-l-2 border-burgundy' : ''}`}
                  >
                    <p className={`font-serif text-sm text-charcoal truncate ${poem.language === 'hi' ? 'font-devanagari' : ''}`}>
                      {poem.title || 'Untitled'}
                    </p>
                    <p className="font-sans text-xs text-muted mt-0.5">
                      {poem.pen_name ?? poem.full_name} · {poem.line_count} lines
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Review panel */}
        {selected ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-parchment-border bg-parchment/30">
              <button onClick={() => setSelected(null)} className="lg:hidden flex items-center gap-1.5 font-sans text-sm text-muted">
                <ArrowLeft size={15} /> Back
              </button>
              <div>
                <p className="font-display text-sm text-charcoal">{selected.pen_name ?? selected.full_name}</p>
                <p className="font-sans text-xs text-muted">@{selected.username}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => review('feedback_required')} disabled={reviewing} className="flex items-center gap-1.5 font-sans text-xs border border-parchment-border px-3 py-2 hover:bg-parchment transition-colors text-terra-muted">
                  <RefreshCw size={12} /> Request Revision
                </button>
                <button onClick={() => review('editorial_approval')} disabled={reviewing} className="flex items-center gap-1.5 font-sans text-xs bg-burgundy text-ivory px-3 py-2 hover:bg-burgundy-dark transition-colors">
                  <Check size={12} /> Approve
                </button>
              </div>
            </div>

            {/* Poem content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10">
              <h2 className={`font-display text-2xl text-charcoal mb-8 ${selected.language === 'hi' ? 'font-devanagari' : ''}`}>
                {selected.title}
              </h2>
              <div className={selected.language === 'hi' ? 'poem-text-hindi' : 'poem-text'}>
                {selected.content}
              </div>
            </div>

            {/* Feedback */}
            <div className="border-t border-parchment-border p-4 bg-parchment/30">
              <div className="flex items-center gap-1.5 mb-2">
                <MessageSquare size={13} className="text-muted" />
                <span className="font-sans text-xs text-muted">Editorial feedback (sent to poet)</span>
              </div>
              <textarea
                className="textarea-field text-sm"
                rows={3}
                value={feedback}
                onChange={e => setFeedback(e.target.value)}
                placeholder="Write constructive, supportive feedback for the poet…"
              />
            </div>
          </div>
        ) : (
          <div className="hidden lg:flex flex-1 items-center justify-center text-center">
            <div>
              <Eye size={36} className="text-muted/30 mx-auto mb-3" />
              <p className="font-serif text-muted text-lg">Select a poem to review</p>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  )
}
