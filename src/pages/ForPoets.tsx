import { Link } from 'react-router-dom'
import { PenLine, Shield, BookOpen, Award, TrendingUp, Users, MessageSquare } from 'lucide-react'
import { PUBLISHING, PRICING } from '../config'

const FEATURES = [
  {
    icon: PenLine,
    title: 'Private by Default',
    desc: 'Every poem you write stays entirely private until you choose to submit it. No pressure, no exposure.',
  },
  {
    icon: Shield,
    title: 'Your Copyright, Always',
    desc: 'You retain full copyright over all your work. We publish with explicit, granular permission agreements.',
  },
  {
    icon: BookOpen,
    title: 'Bilingual Editing',
    desc: 'Write in Hindi, English, or any Indian language with a purpose-built editor that respects each script.',
  },
  {
    icon: MessageSquare,
    title: 'Compassionate Feedback',
    desc: 'Editorial feedback is specific, respectful, and actionable — never generic.',
  },
  {
    icon: Award,
    title: 'Anthology Selection',
    desc: `Up to ${PUBLISHING.anthologyMaxPoems} poems selected per anthology after a thorough ${PUBLISHING.cycleMonths}-month editorial process.`,
  },
  {
    icon: TrendingUp,
    title: `${PUBLISHING.royaltyAuthorPct}% Royalties`,
    desc: 'Poets earn 98% of all royalties from anthology sales. The platform takes only 2% to stay running.',
  },
]

const STEPS = [
  { num: '01', title: 'Write', desc: 'Draft your poems privately. Use the bilingual editor. Keep as many drafts as you like — there is no limit.' },
  { num: '02', title: 'Revise', desc: 'Revise at your own pace. Version history keeps every iteration.' },
  { num: '03', title: 'Submit', desc: 'When a poem feels ready, submit it to the current open anthology cycle.' },
  { num: '04', title: 'Review', desc: 'Our editorial team reads every submission. If revision is needed, you receive private, specific feedback.' },
  { num: '05', title: 'Publish', desc: 'Selected poems appear in the anthology. You receive royalties on every copy sold.' },
]

export default function ForPoets() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-container py-20">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-5">
            For Poets
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-charcoal leading-[1.15] mb-5">
            A platform built for<br />
            <em className="text-burgundy not-italic">poets first.</em>
          </h1>
          <p className="font-serif text-lg text-muted leading-relaxed mb-8 max-w-xl">
            ManKavya was built with one priority: giving poets a home where their work
            is treated with the seriousness it deserves.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/register" className="btn-primary">Join for Free</Link>
            <Link to="/faq" className="btn-secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-parchment border-y border-parchment-border">
        <div className="section-container py-16">
          <h2 className="section-title mb-10 max-w-sm">What you get as a ManKavya poet</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card">
                <Icon className="text-burgundy mb-3" size={22} />
                <h3 className="font-sans font-semibold text-sm text-charcoal mb-1.5">{title}</h3>
                <p className="font-serif text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-container py-16">
        <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-4">
          The Journey
        </p>
        <h2 className="section-title mb-10 max-w-sm">From first draft to published poem</h2>
        <div className="space-y-5">
          {STEPS.map(({ num, title, desc }) => (
            <div key={num} className="flex gap-6 items-start border-b border-parchment-border pb-5 last:border-0 last:pb-0">
              <span className="font-display text-3xl font-bold text-parchment-border shrink-0 w-12">{num}</span>
              <div>
                <h3 className="font-sans font-semibold text-charcoal mb-1">{title}</h3>
                <p className="font-serif text-muted leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-charcoal text-ivory">
        <div className="section-container py-16">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold text-terra uppercase tracking-[0.2em] mb-4">
              Membership
            </p>
            <h2 className="font-display text-3xl text-ivory mb-5">Free to join. Membership unlocks more.</h2>
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="bg-white/5 border border-white/10 rounded p-6">
                <h3 className="font-sans font-semibold text-ivory mb-1">Free</h3>
                <p className="font-display text-3xl text-ivory font-bold mb-4">₹0</p>
                <ul className="font-serif text-sm text-muted space-y-2">
                  <li>• Write unlimited drafts</li>
                  <li>• Submit to open anthology cycles</li>
                  <li>• Access editorial feedback</li>
                  <li>• Version history</li>
                </ul>
              </div>
              <div className="bg-burgundy/20 border border-burgundy/40 rounded p-6">
                <h3 className="font-sans font-semibold text-ivory mb-1">Member</h3>
                <p className="font-display text-3xl text-ivory font-bold mb-1">₹{PRICING.monthlyINR}<span className="text-sm font-sans font-normal text-muted">/mo</span></p>
                <p className="font-sans text-xs text-muted mb-4">or ₹{PRICING.yearlyINR}/year</p>
                <ul className="font-serif text-sm text-muted space-y-2">
                  <li>• Everything in Free</li>
                  <li>• Priority editorial queue</li>
                  <li>• Extended critique sessions</li>
                  <li>• Early anthology previews</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container py-16 text-center">
        <h2 className="font-display text-3xl text-charcoal mb-4">Ready to begin?</h2>
        <p className="font-serif text-muted text-lg max-w-md mx-auto mb-8">
          Your first poem could be the one someone reads for the rest of their life.
        </p>
        <Link to="/register" className="btn-primary text-base px-8 py-3">Create Your Free Account</Link>
      </section>
    </div>
  )
}
