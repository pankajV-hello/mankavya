import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Send, Trash2, Clock, Eye } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell'
import PoemEditor from '../../components/PoemEditor'
import { api } from '../../lib/api'
import type { Poem, FeedbackComment } from '../../lib/types'
import { POEM_STATUSES } from '../../config'

export default function EditPoem() {
  const { id }              = useParams<{ id: string }>()
  const navigate            = useNavigate()
  const [poem, setPoem]     = useState<Poem | null>(null)
  const [feedback, setFeed] = useState<FeedbackComment[]>([])
  const [loading, setLoad]  = useState(true)
  const [submitPending, setSP] = useState(false)
  const [deletePending, setDP] = useState(false)
  const [confirmDelete, setCD] = useState(false)

  useEffect(() => {
    if (!id) return
    Promise.all([
      api.getPoem(id) as Promise<{ poem: Poem }>,
    ]).then(([{ poem }]) => {
      setPoem(poem)
    }).catch(() => navigate('/dashboard/library'))
     .finally(() => setLoad(false))
  }, [id])

  async function handleSubmit() {
    if (!id) return
    setSP(true)
    try {
      await api.submitPoem(id)
      setPoem(p => p ? { ...p, status: 'submitted' } : p)
    } catch (err: unknown) {
      alert((err as Error).message)
    } finally {
      setSP(false)
    }
  }

  async function handleDelete() {
    if (!id) return
    setDP(true)
    try {
      await api.deletePoem(id)
      navigate('/dashboard/library')
    } catch (err: unknown) {
      alert((err as Error).message)
      setDP(false)
    }
  }

  if (loading) return <DashboardShell><div className="p-8 font-serif text-muted">Loading…</div></DashboardShell>
  if (!poem)   return null

  const status      = POEM_STATUSES.find(s => s.key === poem.status)
  const canEdit     = ['draft','feedback_required'].includes(poem.status)
  const canSubmit   = poem.status === 'draft'
  const canResubmit = poem.status === 'feedback_required'

  return (
    <DashboardShell>
      <div className="flex flex-col h-full">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-parchment-border bg-parchment/30">
          <button onClick={() => navigate('/dashboard/library')} className="flex items-center gap-1.5 font-sans text-sm text-muted hover:text-charcoal transition-colors">
            <ArrowLeft size={15} /> Library
          </button>
          <div className="flex items-center gap-3">
            <span className={`badge badge-${status?.color ?? 'muted'}`}>{status?.label}</span>

            {(canSubmit || canResubmit) && (
              <button
                onClick={handleSubmit}
                disabled={submitPending}
                className="flex items-center gap-1.5 btn-primary text-xs py-2 px-4"
              >
                <Send size={13} /> {canResubmit ? 'Resubmit for Review' : 'Submit for Review'}
              </button>
            )}

            {poem.status === 'draft' && (
              <button
                onClick={() => setCD(true)}
                className="flex items-center gap-1.5 font-sans text-xs text-muted hover:text-red-600 transition-colors"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Editor */}
          <div className={`flex-1 overflow-y-auto ${!canEdit ? 'pointer-events-none opacity-80' : ''}`}>
            {canEdit ? (
              <PoemEditor poem={poem} onSave={setPoem} />
            ) : (
              <div className="p-6 md:p-10">
                <p className={`font-display text-2xl text-charcoal mb-6 ${poem.language === 'hi' ? 'font-devanagari' : ''}`}>
                  {poem.title}
                </p>
                <div className={`poem-text${poem.language === 'hi' ? '-hindi' : ''}`}>
                  {poem.content}
                </div>
              </div>
            )}
          </div>

          {/* Feedback sidebar */}
          {feedback.length > 0 && (
            <aside className="hidden lg:flex flex-col w-72 border-l border-parchment-border bg-parchment/30 overflow-y-auto p-4">
              <h3 className="font-display text-sm text-charcoal mb-4">Editorial Feedback</h3>
              <div className="space-y-3">
                {feedback.map(f => (
                  <div key={f.id} className="card-sm text-xs">
                    <p className="font-sans text-muted mb-1">{f.authorName} · {new Date(f.createdAt).toLocaleDateString('en-IN')}</p>
                    <p className="font-sans text-charcoal leading-relaxed">{f.content}</p>
                  </div>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Delete confirm modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-charcoal/50 z-50 flex items-center justify-center p-4">
          <div className="bg-ivory border border-parchment-border p-8 max-w-sm w-full">
            <h3 className="font-display text-lg text-charcoal mb-3">Delete this poem?</h3>
            <p className="font-sans text-sm text-muted mb-6 leading-relaxed">
              This will permanently delete <strong>"{poem.title || 'Untitled'}"</strong>. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setCD(false)} className="btn-secondary flex-1 justify-center text-sm">Cancel</button>
              <button onClick={handleDelete} disabled={deletePending} className="btn-danger flex-1 justify-center text-sm">
                {deletePending ? 'Deleting…' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  )
}
