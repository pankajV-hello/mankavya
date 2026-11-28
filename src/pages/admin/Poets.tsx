import { useState, useEffect } from 'react'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'

type Poet = {
  id: string
  display_name: string
  username: string
  email: string
  role: string
  poem_count: number
  created_at: string
}

export default function Poets() {
  const [poets, setPoets] = useState<Poet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    api.adminPoets()
      .then((data: any) => {
        setPoets(data.poets ?? data ?? [])
        setLoading(false)
      })
      .catch((err: any) => {
        setError(err.message ?? 'Failed to load poets.')
        setLoading(false)
      })
  }, [])

  const filtered = poets.filter(p =>
    p.display_name?.toLowerCase().includes(search.toLowerCase()) ||
    p.username?.toLowerCase().includes(search.toLowerCase()) ||
    p.email?.toLowerCase().includes(search.toLowerCase())
  )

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
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-6">Name</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-6 hidden sm:table-cell">Username</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-6 hidden md:table-cell">Email</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-left py-2 pr-6">Role</th>
                <th className="font-sans font-semibold text-xs text-muted uppercase tracking-wider text-right py-2">Poems</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="py-10 text-center font-serif text-muted">No poets found.</td></tr>
              )}
              {filtered.map(poet => (
                <tr key={poet.id} className="border-b border-parchment-border last:border-0 hover:bg-parchment/60">
                  <td className="py-3 pr-6">
                    <span className="font-sans font-medium text-charcoal">{poet.display_name || '—'}</span>
                  </td>
                  <td className="py-3 pr-6 font-mono text-muted text-xs hidden sm:table-cell">{poet.username}</td>
                  <td className="py-3 pr-6 font-mono text-muted text-xs hidden md:table-cell">{poet.email}</td>
                  <td className="py-3 pr-6">
                    <span className={`badge ${poet.role === 'admin' ? 'badge-burgundy' : poet.role === 'editor' ? 'badge-terra' : 'badge-muted'}`}>
                      {poet.role}
                    </span>
                  </td>
                  <td className="py-3 text-right font-sans text-muted">{poet.poem_count ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  )
}
