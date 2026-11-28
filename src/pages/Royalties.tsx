import { Link } from 'react-router-dom'
import { PUBLISHING, PRICING } from '../config'

export default function Royalties() {
  return (
    <div className="animate-fade-in">
      <section className="section-container py-20">
        <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-5">
          Royalties
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-charcoal leading-[1.15] mb-5">
          Poets earn <em className="text-burgundy not-italic">{PUBLISHING.royaltyAuthorPct}%</em> of royalties.
        </h1>
        <p className="font-serif text-lg text-muted leading-relaxed max-w-xl mb-10">
          We believe poets should own the value of their words. ManKavya takes only {PUBLISHING.royaltyPlatformPct}%
          to sustain the platform. Everything else goes directly to participating poets.
        </p>
      </section>

      <section className="bg-parchment border-y border-parchment-border">
        <div className="section-container py-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="section-title mb-6">How royalties work</h2>
              <div className="space-y-5 font-serif text-muted text-base leading-relaxed">
                <p>
                  Each anthology sells as a print and digital edition. Net revenue from all sales
                  is pooled across poets in that anthology and distributed proportionally based on
                  the number of poems each poet contributed.
                </p>
                <p>
                  Royalty statements are issued every six months, with direct bank transfer to your
                  registered account. A detailed breakdown is available in your poet dashboard.
                </p>
                <p>
                  ManKavya retains {PUBLISHING.royaltyPlatformPct}% only. There are no hidden deductions,
                  agency commissions, or platform transaction fees subtracted from your share.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="card">
                <div className="font-display text-5xl font-bold text-burgundy mb-1">{PUBLISHING.royaltyAuthorPct}%</div>
                <div className="font-sans text-xs font-semibold text-muted uppercase tracking-wider mb-2">To Poets</div>
                <p className="font-serif text-sm text-muted">Distributed proportionally among all poets in the anthology.</p>
              </div>
              <div className="card">
                <div className="font-display text-5xl font-bold text-terra mb-1">{PUBLISHING.royaltyPlatformPct}%</div>
                <div className="font-sans text-xs font-semibold text-muted uppercase tracking-wider mb-2">Platform Sustaining Fee</div>
                <p className="font-serif text-sm text-muted">Covers editorial team, platform development, distribution, and printing costs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container py-16">
        <h2 className="section-title mb-8 max-w-sm">Frequently asked questions</h2>
        <div className="space-y-6 max-w-2xl">
          {[
            {
              q: 'When do I receive my royalty payment?',
              a: 'Royalty statements are issued every six months from the date of publication. Payment is made within 30 days of the statement.',
            },
            {
              q: 'What if my poem appears in more than one anthology?',
              a: 'Each anthology is treated independently. If your poem is selected for a second anthology (with fresh permission), you receive separate royalties from each.',
            },
            {
              q: 'Is there a minimum threshold for payment?',
              a: 'Yes — ₹500 or $10 USD. Amounts below this are carried forward to the next period.',
            },
            {
              q: 'What rights does ManKavya acquire when I grant permission?',
              a: 'Only the rights you explicitly agree to, specified per use. You always retain copyright. We never acquire rights for future use without fresh permission.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-parchment-border pb-5 last:border-0 last:pb-0">
              <h3 className="font-sans font-semibold text-charcoal mb-2">{q}</h3>
              <p className="font-serif text-muted leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-parchment border-y border-parchment-border">
        <div className="section-container py-12 text-center">
          <h2 className="font-display text-2xl text-charcoal mb-4">Ready to start earning?</h2>
          <p className="font-serif text-muted max-w-md mx-auto mb-8">
            Join ManKavya today. Write privately, submit when you're ready, and earn from your words.
          </p>
          <Link to="/register" className="btn-primary">Create Free Account</Link>
        </div>
      </section>
    </div>
  )
}
