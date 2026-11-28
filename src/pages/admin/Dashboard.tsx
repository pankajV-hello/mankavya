import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, BookOpen, Clock, CheckCircle, Send, AlertCircle, Calendar, Shield } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { api } from '../../lib/api'
import type { AdminStats } from '../../lib/types'
import DashboardShell from '../../components/DashboardShell'

export default function AdminDashboard() {
  const { user }             = useAuth()
  const [stats, setStats]    = useState<AdminStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role !== 'admin' && user?.role !== 'editor') return
    api.adminStats()
      .then(data => setStats(data as AdminStats))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  if (user?.role !== 'admin' && user?.role !== 'editor') {
    return <DashboardShell><div className="p-8 font-serif text-muted">Access denied.</div></DashboardShell>
  }

  const cards = [
    { icon: Users,        label: 'Total Poets',       value: stats?.totalPoets ?? 0,     sub: `${stats?.activePoets ?? 0} active`,        color: 'text-burgundy' },
    { icon: BookOpen,     label: 'Total Poems',        value: stats?.totalPoems ?? 0,     sub: 'in the platform',                           color: 'text-terra' },
    { icon: Send,         label: 'New Submissions',    value: stats?.newSubmissions ?? 0,  sub: 'awaiting initial review',                   color: 'text-burgundy' },
    { icon: Clock,        label: 'Under Review',       value: stats?.awaitingReview ?? 0,  sub: 'in review queue',                           color: 'text-terra' },
    { icon: AlertCircle,  label: 'Needs Revision',     value: stats?.awaitingRevision ?? 0, sub: 'feedback sent to poet',                   color: 'text-red-500' },
    { icon: CheckCircle,  label: 'Approved',           value: stats?.approvedPoems ?? 0,   sub: 'ready for anthology',                       color: 'text-green-600' },
  ]

  return (
    <DashboardShell>
      <div className="p-6 md:p-8 max-w-5xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Shield size={20} className="text-burgundy" />
          <div>
            <h1 className="font-display text-2xl text-charcoal">Admin Dashboard</h1>
            <p className="font-sans text-xs text-muted">ManKavya · Editorial Control Panel</p>
          </div>
        </div>

        {/* Stats */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {[...Array(6)].map((_, i) => <div key={i} className="h-24 bg-parchment animate-pulse border border-parchment-border" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {cards.map(card => (
              <div key={card.label} className="card">
                <card.icon size={18} className={`${card.color} mb-3`} />
                <p className="font-display text-2xl text-charcoal mb-0.5">{card.value}</p>
                <p className="font-sans text-xs font-medium text-charcoal">{card.label}</p>
                <p className="font-sans text-xs text-muted">{card.sub}</p>
              </div>
            ))}
          </div>
        )}

        {/* Quick links */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Link to="/admin/poems?status=submitted" className="card hover:border-burgundy/30 transition-colors group flex items-center justify-between">
            <div>
              <p className="font-display text-sm text-charcoal group-hover:text-burgundy transition-colors">Review New Submissions</p>
              <p className="font-sans text-xs text-muted mt-1">{stats?.newSubmissions ?? 0} poems awaiting review</p>
            </div>
            <Send size={18} className="text-muted" />
          </Link>
          <Link to="/admin/poets" className="card hover:border-burgundy/30 transition-colors group flex items-center justify-between">
            <div>
              <p className="font-display text-sm text-charcoal group-hover:text-burgundy transition-colors">Manage Poets</p>
              <p className="font-sans text-xs text-muted mt-1">{stats?.totalPoets ?? 0} registered poets</p>
            </div>
            <Users size={18} className="text-muted" />
          </Link>
          <Link to="/admin/publishing" className="card hover:border-burgundy/30 transition-colors group flex items-center justify-between">
            <div>
              <p className="font-display text-sm text-charcoal group-hover:text-burgundy transition-colors">Publishing Cycles</p>
              <p className="font-sans text-xs text-muted mt-1">Manage anthology timelines</p>
            </div>
            <Calendar size={18} className="text-muted" />
          </Link>
          <Link to="/admin/poems?status=anthology_selection" className="card hover:border-burgundy/30 transition-colors group flex items-center justify-between">
            <div>
              <p className="font-display text-sm text-charcoal group-hover:text-burgundy transition-colors">Anthology Selection</p>
              <p className="font-sans text-xs text-muted mt-1">{stats?.approvedPoems ?? 0} approved poems</p>
            </div>
            <BookOpen size={18} className="text-muted" />
          </Link>
        </div>

        {/* Current cycle */}
        {stats?.currentCycle && (
          <div className="border border-burgundy/20 bg-burgundy/5 p-5">
            <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-widest mb-2">Active Publishing Cycle</p>
            <p className="font-display text-lg text-charcoal">{stats.currentCycle.title}</p>
            <div className="grid sm:grid-cols-2 gap-3 mt-3">
              <div>
                <p className="font-sans text-xs text-muted">Submissions Open</p>
                <p className="font-sans text-sm text-charcoal">{new Date((stats.currentCycle as unknown as Record<string, string>).submission_opens_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <div>
                <p className="font-sans text-xs text-muted">Submissions Close</p>
                <p className="font-sans text-sm text-charcoal">{new Date((stats.currentCycle as unknown as Record<string, string>).submission_closes_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  )
}
