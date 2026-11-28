import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PenLine, BookOpen, Send, Clock, CheckCircle, Star, Plus, Calendar } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { api } from '../../lib/api'
import type { DashboardStats, Poem } from '../../lib/types'
import { POEM_STATUSES } from '../../config'
import DashboardShell from '../../components/DashboardShell'

export default function Dashboard() {
  const { user }             = useAuth()
  const [stats, setStats]    = useState<DashboardStats | null>(null)
  const [recent, setRecent]  = useState<Poem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.getPoems() as Promise<{ poems: Poem[] }>,
    ]).then(([{ poems }]) => {
      setRecent(poems.slice(0, 5))
      setStats({
        totalPoems: poems.length,
        drafts:       poems.filter(p => p.status === 'draft').length,
        submitted:    poems.filter(p => p.status === 'submitted').length,
        underReview:  poems.filter(p => ['initial_review','feedback_required','revised','editorial_approval'].includes(p.status)).length,
        approved:     poems.filter(p => p.status === 'anthology_selection').length,
        published:    poems.filter(p => p.status === 'published').length,
      })
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const statCards = [
    { icon: PenLine,      label: 'Drafts',        value: stats?.drafts ?? 0,      to: '/dashboard/library?status=draft' },
    { icon: Send,         label: 'Submitted',      value: stats?.submitted ?? 0,   to: '/dashboard/library?status=submitted' },
    { icon: Clock,        label: 'Under Review',   value: stats?.underReview ?? 0, to: '/dashboard/library?status=review' },
    { icon: CheckCircle,  label: 'Approved',       value: stats?.approved ?? 0,    to: '/dashboard/library?status=approved' },
    { icon: Star,         label: 'Published',      value: stats?.published ?? 0,   to: '/dashboard/library?status=published' },
    { icon: BookOpen,     label: 'Total Poems',    value: stats?.totalPoems ?? 0,  to: '/dashboard/library' },
  ]

  return (
    <DashboardShell>
      <div className="p-6 md:p-8 max-w-5xl">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="font-display text-2xl md:text-3xl text-charcoal mb-1">
            Welcome back, {user?.penName ?? user?.fullName?.split(' ')[0]}.
          </h1>
          <p className="font-devanagari text-muted">आपकी कविताएँ आपका इंतज़ार कर रही हैं।</p>
        </div>

        {/* Quick action */}
        <Link to="/dashboard/studio" className="inline-flex items-center gap-2 btn-primary mb-10">
          <Plus size={16} /> Write a New Poem
        </Link>

        {/* Stats grid */}
        {!loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
            {statCards.map(card => (
              <Link key={card.label} to={card.to} className="card hover:border-burgundy/30 transition-colors group">
                <div className="flex items-center justify-between mb-3">
                  <card.icon size={18} className="text-muted group-hover:text-burgundy transition-colors" />
                </div>
                <p className="font-display text-2xl text-charcoal mb-0.5">{card.value}</p>
                <p className="font-sans text-xs text-muted uppercase tracking-wide">{card.label}</p>
              </Link>
            ))}
          </div>
        )}

        {/* Recent poems */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg text-charcoal">Recent Poems</h2>
            <Link to="/dashboard/library" className="font-sans text-xs text-burgundy hover:underline">
              View all
            </Link>
          </div>

          {recent.length === 0 && !loading ? (
            <div className="card text-center py-10">
              <PenLine size={32} className="text-muted/30 mx-auto mb-3" />
              <p className="font-serif text-muted text-lg">Your first poem is waiting to be written.</p>
              <Link to="/dashboard/studio" className="btn-primary mt-6 inline-flex">
                Begin Writing
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {recent.map(poem => {
                const status = POEM_STATUSES.find(s => s.key === poem.status)
                return (
                  <Link
                    key={poem.id}
                    to={`/dashboard/poems/${poem.id}`}
                    className="flex items-center justify-between p-4 bg-parchment border border-parchment-border hover:border-burgundy/30 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-charcoal group-hover:text-burgundy transition-colors truncate">
                        {poem.title || 'Untitled'}
                      </p>
                      <p className="font-sans text-xs text-muted mt-0.5">
                        {new Date(poem.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {' · '}{poem.language === 'hi' ? 'हिन्दी' : 'English'}
                      </p>
                    </div>
                    <span className={`badge badge-${status?.color ?? 'muted'} flex-shrink-0 ml-3`}>
                      {status?.label ?? poem.status}
                    </span>
                  </Link>
                )
              })}
            </div>
          )}
        </div>

        {/* Anthology reminder */}
        <div className="border border-burgundy/20 bg-burgundy/5 p-5 flex items-start gap-4">
          <Calendar size={20} className="text-burgundy flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-sans text-sm font-medium text-charcoal mb-1">Anthology I — Voices Unheard</p>
            <p className="font-sans text-xs text-muted">
              Submissions are currently open. Submit your best poem for consideration.{' '}
              <Link to="/dashboard/submissions" className="text-burgundy hover:underline">
                View submission details →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  )
}
