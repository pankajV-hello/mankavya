import { Link } from 'react-router-dom'
import { Users, PenLine, BookOpen, Award, TrendingUp, Shield, Lock, Heart } from 'lucide-react'
import { BRAND, PUBLISHING } from '../config'

const STEPS = [
  {
    num: '01', icon: Users, title: 'Join the community',
    hindi: 'समुदाय से जुड़ें',
    desc: 'Create a free account with your email, name and a pen name if you prefer one. Registration takes two minutes. You are not required to submit anything immediately.',
  },
  {
    num: '02', icon: PenLine, title: 'Write and preserve your poetry',
    hindi: 'लिखें और सुरक्षित करें',
    desc: 'Your personal writing studio is private to you alone. Write in Hindi, English or any language you choose. Everything you write stays in your private library until you decide otherwise.',
  },
  {
    num: '03', icon: BookOpen, title: 'Receive feedback and improve',
    hindi: 'प्रतिक्रिया पाएं और बेहतर बनें',
    desc: 'When you are ready, submit a poem for editorial review. Our editors provide constructive, respectful feedback to help you refine your work. You choose whether to accept, revise or leave a poem as it is.',
  },
  {
    num: '04', icon: Award, title: 'Participate in anthology selection',
    hindi: 'संकलन के लिए विचार किए जाएं',
    desc: `Twice a year, we curate a poetry anthology from the finest work submitted during that cycle. If your poem is selected, we contact you for your explicit permission before including it.`,
  },
  {
    num: '05', icon: TrendingUp, title: 'Get published and receive royalties',
    hindi: 'प्रकाशित हों और रॉयल्टी पाएं',
    desc: `Poets in published anthologies receive up to ${PUBLISHING.royaltyAuthorPct}% of the agreed distributable royalty pool. We are transparent about every deduction. The platform retains ${PUBLISHING.royaltyPlatformPct}%.`,
  },
]

const PRINCIPLES = [
  { icon: Shield, title: 'Your copyright never transfers', desc: 'Joining this platform does not transfer ownership of your poems to anyone. You remain the copyright holder of everything you write.' },
  { icon: Lock,   title: 'Your unpublished work stays private', desc: 'No one — not other poets, not visitors, not search engines — can read your unpublished poetry. Only you and authorised editorial staff have access.' },
  { icon: Heart,  title: 'Critique is a gift, not a verdict', desc: 'Every piece of feedback on this platform is intended to help you grow. We will never automatically reject a poem based on a quality score.' },
]

export default function HowItWorks() {
  return (
    <div className="animate-fade-in">
      <section className="bg-parchment border-b border-parchment-border">
        <div className="section-container-sm py-16 md:py-24">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-4">How It Works</p>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal leading-tight mb-6">
            Your journey from first word to published poet.
          </h1>
        </div>
      </section>

      {/* Steps */}
      <section className="section-container py-12 md:py-16">
        <div className="space-y-12">
          {STEPS.map((step, i) => (
            <div key={step.num} className={`grid md:grid-cols-2 gap-8 items-start ${i % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
              <div className={i % 2 === 1 ? 'md:col-start-2' : ''}>
                <div className="inline-flex items-center justify-center w-14 h-14 bg-parchment border-2 border-parchment-border mb-4">
                  <step.icon size={22} className="text-burgundy" />
                </div>
                <p className="font-sans text-xs text-muted uppercase tracking-widest mb-1">{step.num}</p>
                <h2 className="font-display text-2xl text-charcoal mb-1">{step.title}</h2>
                <p className="font-devanagari text-muted mb-4">{step.hindi}</p>
                <p className="font-serif text-muted text-lg leading-relaxed">{step.desc}</p>
              </div>
              <div className={`bg-parchment border border-parchment-border p-8 ${i % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                <span className="font-display text-6xl text-burgundy/10 select-none">{step.num}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="bg-charcoal">
        <div className="section-container py-12 md:py-16">
          <h2 className="font-display text-2xl text-ivory mb-8 text-center">Our commitments to you</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {PRINCIPLES.map(p => (
              <div key={p.title} className="border border-ivory/10 p-6">
                <p.icon size={20} className="text-terra mb-4" />
                <h3 className="font-display text-lg text-ivory mb-3">{p.title}</h3>
                <p className="font-sans text-sm text-ivory/60 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container-sm py-16 text-center">
        <h2 className="font-display text-3xl text-charcoal mb-6">Ready to begin?</h2>
        <Link to="/register" className="btn-primary">Join {BRAND.name} — It's Free</Link>
      </section>
    </div>
  )
}
