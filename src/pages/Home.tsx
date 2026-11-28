import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, PenLine, Users, Award, TrendingUp, Quote } from 'lucide-react'
import { BRAND, LANGUAGES, PUBLISHING } from '../config'

function scriptFont(script: string): string {
  const map: Record<string, string> = {
    'Devanagari': "'Noto Serif Devanagari', serif",
    'Bengali':    "'Noto Serif Bengali', serif",
    'Gujarati':   "'Noto Serif Gujarati', serif",
    'Gurmukhi':   "'Noto Serif Gurmukhi', serif",
    'Tamil':      "'Noto Serif Tamil', serif",
    'Telugu':     "'Noto Serif Telugu', serif",
    'Kannada':    "'Noto Serif Kannada', serif",
    'Malayalam':  "'Noto Serif Malayalam', serif",
  }
  return map[script] ?? 'inherit'
}

const STEPS = [
  { icon: Users,      num: '01', title: 'Join the Community',       desc: 'Create your free poet account and find a home for your words.' },
  { icon: PenLine,    num: '02', title: 'Write & Preserve',          desc: 'Write in Hindi, English or any Indian language. Your work stays private until you choose otherwise.' },
  { icon: BookOpen,   num: '03', title: 'Receive Feedback',          desc: 'Work with editors and fellow poets to refine your craft with compassionate critique.' },
  { icon: Award,      num: '04', title: 'Anthology Selection',       desc: 'Your finest work is considered for our carefully curated poetry anthology.' },
  { icon: TrendingUp, num: '05', title: 'Get Published & Earn',      desc: `Up to ${PUBLISHING.royaltyAuthorPct}% of royalties go directly to participating poets.` },
]

const TESTIMONIALS = [
  {
    text: 'मैंने बीस साल से कविताएँ लिखी हैं, पर कभी प्रकाशित नहीं हुईं। यहाँ पहली बार लगा — मेरी आवाज़ मायने रखती है।',
    author: 'Priya S.',
    location: 'Mumbai',
    lang: 'hi',
  },
  {
    text: 'I write in English and sometimes in Punjabi. For the first time, there is a platform that feels like it was made for someone like me.',
    author: 'Harbhajan K.',
    location: 'London',
    lang: 'en',
  },
]

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* ─────────────────────── Hero ─────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="section-container py-20 md:py-28 lg:py-36">
          <div className="max-w-3xl">
            {/* Pre-headline */}
            <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-6">
              A Literary Community for India &amp; Its Diaspora
            </p>

            {/* Main headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.15] mb-4">
              Every poem deserves<br className="hidden sm:block" />
              <em className="text-burgundy not-italic"> a chance to be heard.</em>
            </h1>

            {/* Hindi */}
            <p className="font-devanagari text-xl text-muted mb-8 leading-relaxed">
              {BRAND.taglineHindi}
            </p>

            <p className="font-serif text-lg text-muted leading-relaxed max-w-2xl mb-10">
              Somewhere in a notebook, an old diary or a quiet corner of someone's memory,
              there is a poem waiting to be discovered. We are building a home for those voices.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary">
                Start Writing <ArrowRight size={16} />
              </Link>
              <Link to="/our-story" className="btn-secondary">
                Discover Our Mission
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative right panel */}
        <div className="hidden lg:block absolute right-0 top-0 h-full w-1/3 bg-parchment border-l border-parchment-border pointer-events-none">
          <div className="absolute inset-0 flex items-center justify-center p-12 opacity-20">
            <div className="font-devanagari text-6xl text-burgundy leading-loose text-center select-none">
              क<br />वि<br />ता
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────── The Idea ─────────────────────────── */}
      <section className="bg-parchment border-y border-parchment-border">
        <div className="section-container py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-4">
                The Idea
              </p>
              <h2 className="section-title mb-6">
                Countless poets have never been published.
              </h2>
              <p className="font-serif text-muted text-lg leading-relaxed mb-4">
                Not because they lack imagination or talent —
                but because they have never had access to the right platform,
                the right encouragement or the right publishing opportunity.
              </p>
              <p className="font-serif text-muted text-lg leading-relaxed">
                {BRAND.name} exists to change that. We want to discover emerging voices,
                nurture their creativity and give their poetry an opportunity to reach
                readers across the world.
              </p>
            </div>

            {/* Featured quote */}
            <div className="bg-ivory border border-parchment-border p-8 relative">
              <Quote size={32} className="text-burgundy/20 absolute top-6 left-6" />
              <p className="font-devanagari text-xl leading-relaxed text-charcoal mb-6 mt-4">
                चाहे आपने सौ कविताएँ लिखी हों या अभी तक पहली भी नहीं —<br />
                यहाँ आपकी आवाज़ के लिए जगह है।
              </p>
              <p className="font-serif text-sm text-muted italic">
                Whether you have written a hundred poems or have never written your first,
                there is room for your voice here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────── How It Works ─────────────────────── */}
      <section className="section-container py-16 md:py-24">
        <div className="text-center mb-14">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">
            Your Journey
          </p>
          <h2 className="section-title">How {BRAND.name} works</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="relative group"
            >
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-[calc(50%+2.5rem)] w-full h-px bg-parchment-border z-0" />
              )}
              <div className="relative z-10 text-center px-2">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-parchment border-2 border-parchment-border group-hover:border-burgundy transition-colors duration-300 mb-4">
                  <step.icon size={22} className="text-burgundy" />
                </div>
                <p className="font-sans text-xs text-muted uppercase tracking-widest mb-1">{step.num}</p>
                <h3 className="font-display text-sm font-semibold text-charcoal mb-2">{step.title}</h3>
                <p className="font-sans text-xs text-muted leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/how-it-works" className="btn-ghost text-sm text-burgundy hover:text-burgundy-dark">
            Learn more about the process <ArrowRight size={14} className="inline" />
          </Link>
        </div>
      </section>

      {/* ─────────────────────── Publishing Calendar ──────────────── */}
      <section className="bg-charcoal text-ivory">
        <div className="section-container py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-sans text-xs font-semibold text-terra uppercase tracking-[0.2em] mb-4">
                Publishing Cycle
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-ivory leading-tight mb-6">
                A new anthology<br />every {PUBLISHING.cycleMonths}–{PUBLISHING.cycleMonths + 1} months.
              </h2>
              <p className="font-serif text-ivory/70 text-lg leading-relaxed mb-8">
                Each anthology is a carefully curated collection of the finest poetry submitted
                during that cycle. Selected poets receive author credits, an opportunity to
                be read worldwide, and their share of royalties where applicable.
              </p>
              <Link to="/anthologies" className="inline-flex items-center gap-2 font-sans text-sm text-terra hover:text-terra-light transition-colors">
                View upcoming anthology <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-4">
              <div className="border border-ivory/10 p-6">
                <p className="font-sans text-xs text-ivory/50 uppercase tracking-widest mb-1">Current Cycle</p>
                <p className="font-display text-lg text-ivory">Anthology I — Voices Unheard</p>
                <p className="font-sans text-sm text-ivory/60 mt-1">Submissions open now</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-ivory/10">
                    <div className="h-full w-1/3 bg-terra" />
                  </div>
                  <span className="font-sans text-xs text-ivory/50">Accepting submissions</span>
                </div>
              </div>
              <div className="border border-ivory/10 p-6 opacity-60">
                <p className="font-sans text-xs text-ivory/50 uppercase tracking-widest mb-1">Coming Soon</p>
                <p className="font-display text-lg text-ivory">Anthology II — Roots & Rivers</p>
                <p className="font-sans text-sm text-ivory/50 mt-1">Opens when Anthology I closes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────── Languages ────────────────────────── */}
      <section className="section-container py-16 md:py-20">
        <div className="text-center mb-10">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">
            Your Language, Your Voice
          </p>
          <h2 className="section-title mb-4">Write in the language your heart speaks</h2>
          <p className="font-sans text-muted max-w-xl mx-auto leading-relaxed">
            Write in Hindi, English, Bengali, Marathi, Gujarati, Punjabi, Tamil, Telugu, Kannada or Malayalam — every script rendered beautifully.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {LANGUAGES.map(lang => (
            <div
              key={lang.code}
              className="px-5 py-3 border border-burgundy/30 bg-burgundy/5 text-charcoal hover:bg-burgundy/10 cursor-pointer font-sans text-sm transition-all duration-200"
            >
              <span style={{ fontFamily: scriptFont(lang.script) }}>
                {lang.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────── Testimonials ─────────────────────── */}
      <section className="bg-parchment border-y border-parchment-border">
        <div className="section-container py-16 md:py-20">
          <div className="text-center mb-12">
            <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">
              Voices From the Community
            </p>
            <h2 className="section-title">Poets finding their home</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-ivory border border-parchment-border p-8">
                <Quote size={24} className="text-burgundy/30 mb-4" />
                <p className={`text-lg leading-relaxed text-charcoal mb-6 ${t.lang === 'hi' ? 'font-devanagari' : 'font-serif italic'}`}>
                  {t.text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-burgundy/10 flex items-center justify-center">
                    <span className="font-display text-sm text-burgundy">{t.author.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-sans text-sm font-medium text-charcoal">{t.author}</p>
                    <p className="font-sans text-xs text-muted">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── CTA ───────────────────────────────── */}
      <section className="section-container py-20 md:py-28 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="ornamental-divider">
            <span className="font-serif text-muted text-xl">❧</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-charcoal mb-6 leading-tight">
            Your poem is waiting to be written.
          </h2>
          <p className="font-devanagari text-lg text-muted mb-4">
            आपकी कविता लिखे जाने का इंतज़ार कर रही है।
          </p>
          <p className="font-serif text-muted text-lg leading-relaxed mb-10">
            {BRAND.name} is not promising that every poem will be published.
            It is promising that every poet deserves the opportunity to write,
            preserve, learn and be considered.
          </p>
          <Link to="/register" className="btn-primary text-sm py-4 px-8">
            Join the Community — It's Free <ArrowRight size={16} />
          </Link>
          <p className="font-sans text-xs text-muted mt-4">No credit card required. Your words remain yours.</p>
        </div>
      </section>
    </div>
  )
}
