import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Feather, Calendar, BookOpen, Globe } from 'lucide-react'
import { api } from '../lib/api'
import { LANGUAGES } from '../config'

interface Poet {
  username: string; full_name: string; pen_name: string | null; bio: string | null;
  preferred_language: string; is_public: number; created_at: string
}
interface PoemSummary {
  id: string; title: string; language: string; genre: string | null;
  line_count: number; word_count: number; published_at: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
}

export default function PublicPoetProfile() {
  const { username } = useParams<{ username: string }>()
  const [poet, setPoet]   = useState<Poet | null>(null)
  const [poems, setPoems] = useState<PoemSummary[]>([])
  const [loading, setLoading]   = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!username) return
    api.getPublishedPoet(username)
      .then((data: unknown) => {
        const d = data as { poet: Poet; poems: PoemSummary[] }
        setPoet(d.poet)
        setPoems(d.poems)
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [username])

  if (notFound) return <Navigate to="/poetry" replace />

  const preferredLang = LANGUAGES.find(l => l.code === poet?.preferred_language)

  return (
    <div className="min-h-screen paper-bg animate-fade-in">
      {loading ? (
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="font-devanagari text-muted text-lg">मन काव्य…</p>
        </div>
      ) : poet ? (
        <>
          {/* Profile hero */}
          <section className="bg-parchment border-b border-parchment-border">
            <div className="section-container py-12 md:py-16">
              <Link to="/poetry" className="inline-flex items-center gap-1.5 font-sans text-xs text-muted hover:text-charcoal transition-colors mb-8 block">
                <ArrowLeft size={13} /> All poems
              </Link>

              <div className="flex items-start gap-6">
                {/* Avatar circle */}
                <div className="w-16 h-16 rounded-full bg-burgundy/10 border border-burgundy/20 flex items-center justify-center flex-shrink-0">
                  <Feather size={24} className="text-burgundy/60" />
                </div>

                <div className="flex-1 min-w-0">
                  <h1 className="font-display text-3xl md:text-4xl text-charcoal leading-tight">
                    {poet.pen_name || poet.full_name}
                  </h1>
                  {poet.pen_name && (
                    <p className="font-sans text-sm text-muted mt-1">{poet.full_name}</p>
                  )}
                  <p className="font-sans text-sm text-muted/70 mt-0.5">@{poet.username}</p>

                  <div className="flex flex-wrap gap-4 mt-4 text-xs font-sans text-muted">
                    {preferredLang && (
                      <span className="flex items-center gap-1">
                        <Globe size={12} /> Writes in {preferredLang.label}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> Poet since {formatDate(poet.created_at)}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen size={12} /> {poems.length} published {poems.length === 1 ? 'poem' : 'poems'}
                    </span>
                  </div>

                  {poet.bio && (
                    <p className="font-sans text-sm text-charcoal/80 leading-relaxed mt-5 max-w-2xl">{poet.bio}</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Poems list */}
          <section className="section-container py-10">
            <h2 className="font-display text-2xl text-charcoal mb-8">Published poems</h2>

            {poems.length === 0 ? (
              <p className="font-sans text-muted text-sm">No published poems yet.</p>
            ) : (
              <div className="space-y-0 divide-y divide-parchment-border border border-parchment-border">
                {poems.map(poem => {
                  const lang = LANGUAGES.find(l => l.code === poem.language)
                  const isDevanagari = poem.language === 'hi' || poem.language === 'mr'
                  return (
                    <Link
                      key={poem.id}
                      to={`/poetry/${poem.id}`}
                      className="flex items-center justify-between gap-4 p-5 hover:bg-parchment/60 transition-colors group"
                    >
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-display text-lg text-charcoal group-hover:text-burgundy transition-colors truncate ${
                          isDevanagari ? 'font-devanagari' : ''
                        }`}>
                          {poem.title}
                        </h3>
                        <div className="flex items-center gap-3 mt-1 text-xs font-sans text-muted">
                          {lang && <span>{lang.label}</span>}
                          {poem.genre && <span>· {poem.genre}</span>}
                          <span>· {poem.line_count} lines</span>
                        </div>
                      </div>
                      <span className="font-sans text-xs text-muted flex-shrink-0 hidden sm:block">
                        {formatDate(poem.published_at)}
                      </span>
                    </Link>
                  )
                })}
              </div>
            )}
          </section>
        </>
      ) : null}
    </div>
  )
}
