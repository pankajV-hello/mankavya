import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { PUBLISHING } from '../config'

type Cycle = {
  id: string
  title: string
  theme: string | null
  submission_opens: string
  submission_closes: string
  status: 'open' | 'closed' | 'upcoming' | 'published'
}

const STATUS_LABEL: Record<Cycle['status'], string> = {
  open: 'Open for Submissions',
  closed: 'Selection in Progress',
  upcoming: 'Opening Soon',
  published: 'Published',
}

const STATUS_COLOR: Record<Cycle['status'], string> = {
  open: 'badge-terra',
  closed: 'badge-muted',
  upcoming: 'badge-muted',
  published: 'badge-burgundy',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })
}

export default function Anthologies() {
  const [cycles, setCycles] = useState<Cycle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Seed with known cycles if API unavailable in dev
    setCycles([
      {
        id: 'cycle-1',
        title: 'Anthology I — Voices Unheard',
        theme: 'Longing, belonging, and the words we never said.',
        submission_opens: '2026-11-01',
        submission_closes: '2027-03-31',
        status: 'open',
      },
      {
        id: 'cycle-2',
        title: 'Anthology II — Thresholds',
        theme: 'On crossing — borders, generations, languages, and the spaces in between.',
        submission_opens: '2027-04-01',
        submission_closes: '2027-08-31',
        status: 'upcoming',
      },
      {
        id: 'cycle-3',
        title: 'Anthology III — Unnamed',
        theme: 'An open invitation. No constraints. Whatever demands to be written.',
        submission_opens: '2027-09-01',
        submission_closes: '2028-01-31',
        status: 'upcoming',
      },
    ])
    setLoading(false)
  }, [])

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-container py-20">
        <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-5">
          Anthologies
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-charcoal leading-[1.15] mb-5 max-w-2xl">
          Each anthology is a chapter<br />in a continuing conversation.
        </h1>
        <p className="font-serif text-lg text-muted leading-relaxed max-w-xl mb-8">
          We publish one anthology every {PUBLISHING.cycleMonths} months, selecting between {PUBLISHING.anthologyMinPoems}
          {' '}and {PUBLISHING.anthologyMaxPoems} poems per volume. Each submission cycle is open for twelve weeks.
        </p>
        <Link to="/register" className="btn-primary">Submit Your Poems</Link>
      </section>

      {/* Cycles */}
      <section className="bg-parchment border-y border-parchment-border">
        <div className="section-container py-16">
          <h2 className="section-title mb-8">Publishing Cycles</h2>
          {loading ? (
            <p className="font-serif text-muted">Loading cycles…</p>
          ) : (
            <div className="space-y-6">
              {cycles.map((cycle) => (
                <article key={cycle.id} className="card flex flex-col sm:flex-row sm:items-start gap-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-display text-xl text-charcoal font-semibold italic">{cycle.title}</h3>
                      <span className={`badge ${STATUS_COLOR[cycle.status]}`}>{STATUS_LABEL[cycle.status]}</span>
                    </div>
                    {cycle.theme && (
                      <p className="font-serif text-muted text-sm mb-3 italic">{cycle.theme}</p>
                    )}
                    <p className="font-sans text-xs text-muted uppercase tracking-wider">
                      {formatDate(cycle.submission_opens)} – {formatDate(cycle.submission_closes)}
                    </p>
                  </div>
                  {cycle.status === 'open' && (
                    <Link to="/register" className="btn-primary shrink-0 self-start">
                      Submit Now
                    </Link>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process */}
      <section className="section-container py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-4">
              The Editorial Process
            </p>
            <h2 className="section-title mb-5">How we select poems</h2>
            <div className="space-y-5 font-serif text-muted text-base leading-relaxed">
              <p>
                Every submission is read by at least two members of our editorial team. We do
                not use automated filtering at any stage.
              </p>
              <p>
                Poems are evaluated for voice, craft, emotional resonance, and contribution
                to the anthology as a whole — not for following prescribed forms or trends.
              </p>
              <p>
                Poets whose work reaches the final round but is not selected receive
                specific written feedback and are invited to revise and resubmit in the next cycle.
              </p>
            </div>
          </div>
          <div className="font-serif text-muted space-y-6">
            <div className="border-l-2 border-parchment-border pl-5">
              <h3 className="font-sans font-semibold text-sm text-charcoal mb-1">Submission Phase</h3>
              <p className="text-sm leading-relaxed">12 weeks open. Poets submit one or more poems to the cycle. No entry fee.</p>
            </div>
            <div className="border-l-2 border-parchment-border pl-5">
              <h3 className="font-sans font-semibold text-sm text-charcoal mb-1">Initial Review</h3>
              <p className="text-sm leading-relaxed">Editors read all submissions. Shortlisted poems advance; others receive brief feedback.</p>
            </div>
            <div className="border-l-2 border-parchment-border pl-5">
              <h3 className="font-sans font-semibold text-sm text-charcoal mb-1">Revision Round</h3>
              <p className="text-sm leading-relaxed">Shortlisted poets may receive revision requests with specific editorial notes.</p>
            </div>
            <div className="border-l-2 border-parchment-border pl-5">
              <h3 className="font-sans font-semibold text-sm text-charcoal mb-1">Final Selection</h3>
              <p className="text-sm leading-relaxed">Editorial approval, permission agreements, and anthology assembly.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
