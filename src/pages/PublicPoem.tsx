import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, User, BookOpen, Globe } from 'lucide-react'
import { api } from '../lib/api'
import { poemFontClass } from '../lib/types'
import { LANGUAGES } from '../config'

interface Poem {
  id: string; title: string; content: string; language: string; genre: string | null;
  line_count: number; word_count: number; published_at: string;
  username: string; full_name: string; pen_name: string | null; bio: string | null
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function PublicPoem() {
  const { id } = useParams<{ id: string }>()
  const [poem, setPoem]       = useState<Poem | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    api.getPublicPoem(id)
      .then((data: unknown) => setPoem((data as { poem: Poem }).poem))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (notFound) return <Navigate to="/poetry" replace />

  const langLabel = LANGUAGES.find(l => l.code === poem?.language)

  return (
    <div className="min-h-screen paper-bg animate-fade-in">
      {loading ? (
        <div className="flex items-center justify-center min-h-[60vh]">
          <p className="font-devanagari text-muted text-lg">मन काव्य…</p>
        </div>
      ) : poem ? (
        <>
          {/* Back nav */}
          <div className="border-b border-parchment-border bg-parchment/40">
            <div className="section-container-sm py-3">
              <Link to="/poetry" className="inline-flex items-center gap-1.5 font-sans text-xs text-muted hover:text-charcoal transition-colors">
                <ArrowLeft size={13} /> All poems
              </Link>
            </div>
          </div>

          {/* Poem body */}
          <article className="section-container-sm py-12 md:py-20">
            {/* Meta header */}
            <header className="mb-10">
              {poem.genre && (
                <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-4">
                  {poem.genre}
                </p>
              )}
              <h1 className={`font-display text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight mb-6 ${
                poem.language === 'hi' || poem.language === 'mr' ? 'font-devanagari' : ''
              }`}>
                {poem.title}
              </h1>

              {/* Byline */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-sans text-muted border-t border-parchment-border pt-5">
                <Link to={`/@${poem.username}`} className="flex items-center gap-1.5 hover:text-charcoal transition-colors">
                  <User size={13} />
                  <span>{poem.pen_name || poem.full_name}</span>
                  <span className="text-muted/60">@{poem.username}</span>
                </Link>
                {langLabel && (
                  <span className="flex items-center gap-1 text-xs">
                    <Globe size={12} />
                    {langLabel.label}
                  </span>
                )}
                <span className="flex items-center gap-1 text-xs">
                  <BookOpen size={12} />
                  {poem.line_count} lines · {poem.word_count} words
                </span>
                <span className="text-xs">{formatDate(poem.published_at)}</span>
              </div>
            </header>

            {/* Poem text */}
            <div className="ornamental-divider mb-10">
              <span className="text-burgundy/40 font-display text-xl">॥</span>
            </div>

            <div className={`${poemFontClass(poem.language)} text-poem-base text-charcoal leading-[2.8] whitespace-pre-wrap max-w-prose`}>
              {poem.content}
            </div>

            <div className="ornamental-divider mt-12">
              <span className="text-burgundy/40 font-display text-xl">॥</span>
            </div>

            {/* Poet card */}
            {poem.bio && (
              <section className="mt-12 p-6 bg-parchment border border-parchment-border">
                <p className="font-sans text-xs font-semibold text-muted uppercase tracking-widest mb-3">About the poet</p>
                <Link to={`/@${poem.username}`} className="font-display text-lg text-charcoal hover:text-burgundy transition-colors block mb-2">
                  {poem.pen_name || poem.full_name}
                </Link>
                <p className="font-sans text-sm text-muted leading-relaxed">{poem.bio}</p>
              </section>
            )}
          </article>
        </>
      ) : null}
    </div>
  )
}
