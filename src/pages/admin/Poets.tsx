import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Eye, ChevronDown } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'

type Poet = {
  id: string
  display_name: string
  username: string
  email: string
  role: string
  is_active: number
  poem_count: number
  created_at: string
}

const ROLES = ['poet', 'editor', 'admin'] as const

export default function Poets() {
  const [poets, setPoets] = useState<Poet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [saving, setSaving] = useState<Record<string, boolean>>({})

  useEffect(() => {
    api.adminPoets()
      .then((data: any) => { setPoets(data.poets ?? data ?? []); setLoading(false) })
      .catch((err: any) => { setError(err.message ?? 'Failed to load poets.'); setLoading(false) })
  }, [])

  const filtered = poets.filter(p =>
    (p.display_name ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (p.username ?? '').toLowerCase().includes(search.toLowerCase()) ||
    (p.email ?? '').toLowerCase().includes(search.toLowerCase())
  )

  async function changeRole(id: string, role: string) {
    setSaving(s => ({ ...s, [id + '_role']: true }))
    try {
      await api.adminSetUserRole(id, role)
      setPoets(prev => prev.map(p => p.id === id ? { ...p, role } : p))
    } catch { /* ignore */ }
    setSaving(s => ({ ...s, [id + '_role']: false }))
  }

  async function toggleActive(id: string, current: number) {
    setSaving(s => ({ ...s, [id + '_ban']: true }))
    try {
      await api.adminSetUserStatus(id, !current)
      setPoets(prev => prev.map(p => p.id === id ? { ...p, is_active: current ? 0 : 1 } : p))
    } catch { /* ignore */ }
    setSaving(s => ({ ...s, [id + '_ban']: false }))
  }

  return (
    <DashboardShell title="Poets">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl text-charcoal mb-1">Poets</h1>
          <p className="font-serif text-muted text-sm">Registered poets on ManKavya.</p>
        </div>
        <input
          type="search"
          placeholder="Search poets…"
          className="input-field w-64"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {loading && <p className="font-serif text-muted text-sm">Loading poets…</p>}
      {error && <p className="text-burgundy text-sm font-sans">{error}</p>}

      {!loading && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-parchment-border">
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-4">Name</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-4 hidden sm:table-cell">Username</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-4 hidden md:table-cell">Email</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-4">Role</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-right py-2 pr-4 hidden sm:table-cell">Poems</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-right py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-10 text-center font-serif text-muted">No poets found.</td></tr>
              )}
              {filtered.map(poet => (
                <tr key={poet.id} className={`border-b border-parchment-border last:border-0 hover:bg-parchment/60 ${!poet.is_active ? 'opacity-60' : ''}`}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="font-sans font-medium text-charcoal">{poet.display_name || '—'}</span>
                      {!poet.is_active && <span className="badge badge-burgundy text-[10px]">banned</span>}
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-mono text-muted text-xs hidden sm:table-cell">{poet.username}</td>
                  <td className="py-3 pr-4 font-mono text-muted text-xs hidden md:table-cell">{poet.email}</td>
                  <td className="py-3 pr-4">
                    <div className="relative inline-block">
                      <select
                        value={poet.role}
                        onChange={e => changeRole(poet.id, e.target.value)}
                        disabled={saving[poet.id + '_role']}
                        className="appearance-none font-sans text-xs py-1 pl-2 pr-6 border border-parchment-border bg-ivory text-charcoal focus:outline-none focus:border-burgundy/50 cursor-pointer"
                      >
                        {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                      <ChevronDown size={11} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-right font-sans text-muted hidden sm:table-cell">{poet.poem_count ?? 0}</td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => toggleActive(poet.id, poet.is_active)}
                        disabled={saving[poet.id + '_ban']}
                        className={`font-sans text-xs px-2.5 py-1 border transition-colors ${
                          poet.is_active
                            ? 'border-burgundy/30 text-burgundy hover:bg-burgundy/5'
                            : 'border-leaf/30 text-leaf hover:bg-leaf/5'
                        }`}
                      >
                        {poet.is_active ? 'Ban' : 'Unban'}
                      </button>
                      <Link
                        to={`/admin/users/${poet.id}`}
                        className="inline-flex items-center gap-1 font-sans text-xs px-2.5 py-1 border border-parchment-border text-muted hover:text-charcoal hover:border-charcoal/30 transition-colors"
                      >
                        <Eye size={12} /> Activity
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  )
}
