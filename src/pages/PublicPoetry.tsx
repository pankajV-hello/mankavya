import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, BookOpen } from 'lucide-react'
import { api } from '../lib/api'
import { LANGUAGES } from '../config'

interface PublicPoem {
  id: string; title: string; content: string; language: string; genre: string | null;
  line_count: number; published_at: string; username: string; full_name: string; pen_name: string | null
}

export default function PublicPoetry() {
  const [poems, setPoems]       = useState<PublicPoem[]>([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [language, setLanguage] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  function load() {
    setLoading(true)
    const params: Record<string, string> = {}
    if (search)   params.search   = search
    if (language) params.language = language
    api.getPublishedPoems(params)
      .then((data: unknown) => setPoems((data as { poems: PublicPoem[] }).poems))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [language])

  return (
    <div className="animate-fade-in">
      <section className="bg-parchment border-b border-parchment-border">
        <div className="section-container py-12 md:py-16">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">The Collection</p>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal leading-tight">
            Poetry from our community
          </h1>
        </div>
      </section>

      <section className="section-container py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              className="input-field pl-9"
              placeholder="Search by title or poet…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && load()}
            />
          </div>
          <select className="select-field w-auto" value={language} onChange={e => setLanguage(e.target.value)}>
            <option value="">All Languages</option>
            {LANGUAGES.filter(l => l.active).map(l => <option key={l.code} value={l.code}>{l.labelEn}</option>)}
          </select>
          <button onClick={load} className="btn-secondary text-sm py-3 px-4">
            <Search size={14} />
          </button>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-parchment animate-pulse border border-parchment-border" />)}
          </div>
        ) : poems.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen size={40} className="text-muted/30 mx-auto mb-4" />
            <p className="font-serif text-muted text-lg">No published poems yet.</p>
            <p className="font-sans text-sm text-muted mt-2">Be among the first to share your work with the world.</p>
            <Link to="/register" className="btn-primary mt-6 inline-flex">Join the Community</Link>
          </div>
        ) : (
          <div className="max-w-3xl space-y-8">
            {poems.map(poem => {
              const langLabel = LANGUAGES.find(l => l.code === poem.language)
              const isDevanagari = poem.language === 'hi' || poem.language === 'mr'
              return (
              <article key={poem.id} className="border-b border-parchment-border pb-8">
                <div className="mb-4">
                  <Link to={`/poetry/${poem.id}`} className="group">
                    <h2 className={`font-display text-xl text-charcoal group-hover:text-burgundy transition-colors mb-1 ${isDevanagari ? 'font-devanagari' : ''}`}>
                      {poem.title}
                    </h2>
                  </Link>
                  <p className="font-sans text-sm text-muted">
                    by{' '}
                    <Link to={`/@${poem.username}`} className="text-charcoal hover:text-burgundy transition-colors">
                      {poem.pen_name ?? poem.full_name}
                    </Link>
                    {langLabel && <> · <span>{langLabel.label}</span></>}
                    {' · '}{poem.line_count} lines
                  </p>
                </div>

                <div className={`${isDevanagari ? 'poem-text-hindi' : 'poem-text'} ${expanded !== poem.id && poem.line_count > 8 ? 'max-h-48 overflow-hidden relative' : ''}`}>
                  {poem.content}
                  {poem.line_count > 8 && expanded !== poem.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-ivory to-transparent" />
                  )}
                </div>

                <div className="flex items-center gap-4 mt-3">
                  {poem.line_count > 8 && (
                    <button
                      onClick={() => setExpanded(expanded === poem.id ? null : poem.id)}
                      className="font-sans text-xs text-burgundy hover:underline"
                    >
                      {expanded === poem.id ? 'Show less' : 'Read in full'}
                    </button>
                  )}
                  <Link to={`/poetry/${poem.id}`} className="font-sans text-xs text-muted hover:text-burgundy transition-colors">
                    Open poem page →
                  </Link>
                </div>
              </article>
            )})}
          </div>
        )}
      </section>
    </div>
  )
}
