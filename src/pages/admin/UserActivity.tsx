import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, BookOpen, Monitor, FileText, Shield, Ban, CheckCircle } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'

type UserProfile = {
  id: string; email: string; username: string; full_name: string; pen_name: string
  display_name: string; bio: string; role: string; is_active: number; is_verified: number
  is_public: number; membership_status: string; preferred_language: string
  city: string; state: string; country: string; website: string
  login_attempts: number; locked_until: string | null; last_login_at: string | null
  created_at: string; updated_at: string; deleted_at: string | null
}
type Poem = {
  id: string; title: string; language: string; genre: string; status: string
  is_public: number; line_count: number; word_count: number
  created_at: string; updated_at: string; published_at: string | null
}
type Session = {
  id: string; ip_address: string; user_agent: string
  created_at: string; expires_at: string; is_active: number
}
type AuditEntry = {
  id: string; actor_id: string; actor_role: string; action: string
  resource: string; resource_id: string; metadata: string | null
  ip_address: string; created_at: string
}
type UserData = { user: UserProfile; poems: Poem[]; sessions: Session[]; audit: AuditEntry[] }

const ROLES = ['poet', 'editor', 'admin'] as const
const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    draft: 'badge-muted', submitted: 'badge-terra', under_review: 'badge-terra',
    approved: 'badge-leaf', rejected: 'badge-burgundy', published: 'badge-leaf',
  }
  return `badge ${map[status] ?? 'badge-muted'}`
}

function fmt(d: string | null | undefined) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
}
function fmtDT(d: string | null | undefined) {
  if (!d) return '—'
  return new Date(d).toLocaleString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function UserActivity() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<'poems' | 'sessions' | 'audit'>('poems')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (!id) return
    api.adminUser(id)
      .then((d: any) => { setData(d); setLoading(false) })
      .catch((e: any) => { setError(e.message ?? 'Failed to load'); setLoading(false) })
  }, [id])

  async function changeRole(role: string) {
    if (!id || saving) return
    setSaving(true); setMsg('')
    try {
      await api.adminSetUserRole(id, role)
      setData(prev => prev ? { ...prev, user: { ...prev.user, role } } : prev)
      setMsg('Role updated.')
    } catch (e: any) { setMsg(e.message ?? 'Failed') }
    setSaving(false)
  }

  async function toggleActive() {
    if (!id || saving || !data) return
    const next = !data.user.is_active
    setSaving(true); setMsg('')
    try {
      await api.adminSetUserStatus(id, next)
      setData(prev => prev ? { ...prev, user: { ...prev.user, is_active: next ? 1 : 0 } } : prev)
      setMsg(next ? 'User reactivated.' : 'User banned.')
    } catch (e: any) { setMsg(e.message ?? 'Failed') }
    setSaving(false)
  }

  if (loading) return <DashboardShell title="User"><p className="font-serif text-muted text-sm">Loading…</p></DashboardShell>
  if (error || !data) return <DashboardShell title="User"><p className="text-burgundy text-sm">{error || 'Not found'}</p></DashboardShell>

  const { user, poems, sessions, audit } = data

  return (
    <DashboardShell title={user.display_name || user.username}>
      {/* Back */}
      <Link to="/admin/poets" className="inline-flex items-center gap-1.5 font-sans text-sm text-muted hover:text-charcoal mb-6">
        <ArrowLeft size={15} /> Back to Poets
      </Link>

      {msg && <p className="mb-4 font-sans text-sm text-leaf">{msg}</p>}

      {/* Profile card */}
      <div className="bg-parchment border border-parchment-border p-5 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center text-xl font-medium">
              {(user.pen_name ?? user.full_name ?? user.email).charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="font-display text-xl text-charcoal">{user.display_name || user.full_name || user.username}</h1>
              {user.pen_name && <p className="font-serif text-sm text-muted italic">{user.pen_name}</p>}
              <p className="font-mono text-xs text-muted mt-0.5">{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Role selector */}
            <select
              value={user.role}
              onChange={e => changeRole(e.target.value)}
              disabled={saving}
              className="input-field text-sm py-1.5 px-3 w-auto"
            >
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {/* Ban / unban */}
            <button
              onClick={toggleActive}
              disabled={saving}
              className={`inline-flex items-center gap-1.5 text-sm px-3 py-1.5 border transition-colors ${
                user.is_active
                  ? 'border-burgundy/40 text-burgundy hover:bg-burgundy/5'
                  : 'border-leaf/40 text-leaf hover:bg-leaf/5'
              }`}
            >
              {user.is_active ? <><Ban size={14} /> Ban</> : <><CheckCircle size={14} /> Unban</>}
            </button>
          </div>
        </div>

        {/* Meta grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
          {[
            { label: 'Status', value: user.is_active ? 'Active' : 'Banned', accent: user.is_active ? 'text-leaf' : 'text-burgundy' },
            { label: 'Verified', value: user.is_verified ? 'Yes' : 'No' },
            { label: 'Role', value: user.role },
            { label: 'Membership', value: user.membership_status || '—' },
            { label: 'Language', value: user.preferred_language || '—' },
            { label: 'Location', value: [user.city, user.state, user.country].filter(Boolean).join(', ') || '—' },
            { label: 'Last login', value: fmtDT(user.last_login_at) },
            { label: 'Joined', value: fmt(user.created_at) },
          ].map(({ label, value, accent }) => (
            <div key={label} className="bg-ivory border border-parchment-border p-2.5">
              <p className="font-sans text-muted uppercase tracking-wider text-[10px] mb-0.5">{label}</p>
              <p className={`font-sans font-medium text-charcoal ${accent ?? ''}`}>{value}</p>
            </div>
          ))}
        </div>

        {user.bio && <p className="mt-4 font-serif text-sm text-muted leading-relaxed border-t border-parchment-border pt-3">{user.bio}</p>}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-parchment-border mb-5">
        {([
          { key: 'poems',    label: 'Poems',    icon: BookOpen,  count: poems.length },
          { key: 'sessions', label: 'Sessions', icon: Monitor,   count: sessions.length },
          { key: 'audit',    label: 'Audit Log', icon: FileText, count: audit.length },
        ] as const).map(({ key, label, icon: Icon, count }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-sans text-sm transition-colors border-b-2 -mb-px ${
              tab === key ? 'border-burgundy text-charcoal' : 'border-transparent text-muted hover:text-charcoal'
            }`}
          >
            <Icon size={14} /> {label}
            <span className="ml-1 font-mono text-xs opacity-60">{count}</span>
          </button>
        ))}
      </div>

      {/* Poems tab */}
      {tab === 'poems' && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-parchment-border">
                {['Title', 'Language', 'Status', 'Lines', 'Words', 'Updated'].map(h => (
                  <th key={h} className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {poems.length === 0 && <tr><td colSpan={6} className="py-8 text-center font-serif text-muted">No poems.</td></tr>}
              {poems.map(p => (
                <tr key={p.id} className="border-b border-parchment-border last:border-0 hover:bg-parchment/60">
                  <td className="py-2.5 pr-4 font-sans text-charcoal max-w-[200px] truncate">{p.title || 'Untitled'}</td>
                  <td className="py-2.5 pr-4 font-sans text-muted text-xs">{p.language}</td>
                  <td className="py-2.5 pr-4"><span className={statusBadge(p.status)}>{p.status}</span></td>
                  <td className="py-2.5 pr-4 font-mono text-muted text-xs">{p.line_count ?? '—'}</td>
                  <td className="py-2.5 pr-4 font-mono text-muted text-xs">{p.word_count ?? '—'}</td>
                  <td className="py-2.5 font-sans text-muted text-xs">{fmt(p.updated_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Sessions tab */}
      {tab === 'sessions' && (
        <div className="space-y-2">
          {sessions.length === 0 && <p className="font-serif text-muted text-sm py-4">No sessions found.</p>}
          {sessions.map(s => (
            <div key={s.id} className={`border p-3 text-xs font-mono ${s.is_active ? 'border-leaf/30 bg-leaf/5' : 'border-parchment-border bg-parchment'}`}>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <span className={`font-sans text-xs font-medium ${s.is_active ? 'text-leaf' : 'text-muted'}`}>
                  {s.is_active ? '● Active' : '○ Expired'}
                </span>
                <span className="text-muted">{fmtDT(s.created_at)}</span>
              </div>
              <p className="mt-1 text-muted truncate">{s.ip_address || '—'} · {s.user_agent?.slice(0, 80) || '—'}</p>
            </div>
          ))}
        </div>
      )}

      {/* Audit tab */}
      {tab === 'audit' && (
        <div className="space-y-1.5">
          {audit.length === 0 && <p className="font-serif text-muted text-sm py-4">No audit log entries.</p>}
          {audit.map(a => {
            const isByUser = a.actor_id === user.id
            return (
              <div key={a.id} className="flex gap-3 items-start py-2 border-b border-parchment-border last:border-0">
                <div className="mt-0.5 shrink-0">
                  <Shield size={13} className={isByUser ? 'text-terra' : 'text-muted'} />
                </div>
                <div className="min-w-0">
                  <p className="font-sans text-xs text-charcoal">
                    <span className="font-medium">{a.action}</span>
                    {' on '}<span className="font-mono">{a.resource}</span>
                    {a.resource_id && a.resource_id !== user.id && <span className="text-muted"> /{a.resource_id.slice(0, 8)}</span>}
                  </p>
                  {a.metadata && (
                    <p className="font-mono text-[10px] text-muted mt-0.5 truncate">{a.metadata}</p>
                  )}
                  <p className="font-sans text-[10px] text-muted mt-0.5">{fmtDT(a.created_at)} · {a.ip_address || '—'}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </DashboardShell>
  )
}
