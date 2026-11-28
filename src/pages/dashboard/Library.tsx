import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Plus, PenLine, Search, Filter } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell'
import { api } from '../../lib/api'
import type { Poem, PoemStatus } from '../../lib/types'
import { POEM_STATUSES, LANGUAGES } from '../../config'

export default function Library() {
  const [poems, setPoems]        = useState<Poem[]>([])
  const [loading, setLoading]    = useState(true)
  const [searchParams]           = useSearchParams()
  const [search, setSearch]      = useState('')
  const [statusFilter, setStatus] = useState<string>(searchParams.get('status') ?? 'all')
  const [langFilter, setLang]    = useState('all')

  useEffect(() => {
    api.getPoems()
      .then((data: unknown) => setPoems((data as { poems: Poem[] }).poems))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = poems.filter(p => {
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    const matchLang   = langFilter === 'all' || p.language === langFilter
    return matchSearch && matchStatus && matchLang
  })

  return (
    <DashboardShell>
      <div className="p-6 md:p-8 max-w-5xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl text-charcoal">My Library</h1>
          <Link to="/dashboard/studio" className="btn-primary text-xs py-2.5 px-4">
            <Plus size={14} /> New Poem
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              className="input-field pl-9"
              placeholder="Search poems…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="select-field w-auto" value={statusFilter} onChange={e => setStatus(e.target.value)}>
            <option value="all">All Status</option>
            {POEM_STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
          <select className="select-field w-auto" value={langFilter} onChange={e => setLang(e.target.value)}>
            <option value="all">All Languages</option>
            {LANGUAGES.filter(l => l.active).map(l => <option key={l.code} value={l.code}>{l.labelEn}</option>)}
          </select>
        </div>

        {/* List */}
        {loading ? (
          <div className="space-y-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-parchment animate-pulse border border-parchment-border" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="card text-center py-16">
            <PenLine size={36} className="text-muted/30 mx-auto mb-4" />
            <p className="font-serif text-muted text-lg mb-6">
              {poems.length === 0 ? 'Your library is empty.' : 'No poems match your filters.'}
            </p>
            {poems.length === 0 && (
              <Link to="/dashboard/studio" className="btn-primary inline-flex">Write Your First Poem</Link>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(poem => {
              const status = POEM_STATUSES.find(s => s.key === poem.status)
              const lang   = LANGUAGES.find(l => l.code === poem.language)
              return (
                <Link
                  key={poem.id}
                  to={`/dashboard/poems/${poem.id}`}
                  className="flex items-center gap-4 p-4 bg-parchment border border-parchment-border hover:border-burgundy/30 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <p className={`font-serif text-charcoal group-hover:text-burgundy transition-colors truncate ${poem.language === 'hi' ? 'font-devanagari' : ''}`}>
                      {poem.title || 'Untitled'}
                    </p>
                    <p className="font-sans text-xs text-muted mt-0.5 flex items-center gap-2">
                      <span>{new Date(poem.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                      <span>·</span>
                      <span>{lang?.label ?? poem.language}</span>
                      <span>·</span>
                      <span>{poem.lineCount} {poem.lineCount === 1 ? 'line' : 'lines'}</span>
                    </p>
                  </div>
                  <span className={`badge badge-${status?.color ?? 'muted'} flex-shrink-0`}>
                    {status?.label ?? poem.status}
                  </span>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </DashboardShell>
  )
}
