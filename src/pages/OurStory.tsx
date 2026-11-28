import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BRAND } from '../config'

export default function OurStory() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-parchment border-b border-parchment-border">
        <div className="section-container-sm py-16 md:py-24">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-4">Our Story</p>
          <h1 className="font-display text-4xl md:text-5xl text-charcoal leading-tight mb-6">
            A platform born from<br />a simple question.
          </h1>
          <p className="font-serif text-xl text-muted leading-relaxed">
            How many extraordinary poems have never been read by a single soul
            outside the room where they were written?
          </p>
        </div>
      </section>

      {/* Story body */}
      <section className="section-container-sm py-12 md:py-16">
        <div className="prose prose-lg max-w-none font-serif text-charcoal">
          <p className="text-muted leading-relaxed mb-6">
            In India alone, millions of people write poetry — in notebooks left in drawers,
            in diaries kept on shelves, in messages sent to friends and family who
            may or may not have understood what they were reading.
          </p>
          <p className="text-muted leading-relaxed mb-6">
            Most of these poets have never called themselves a poet. They have never submitted
            a manuscript, never approached a publisher, never received feedback from an editor.
            Not because their work is unworthy — but because the systems that exist to recognise
            and publish poetry were never designed with them in mind.
          </p>

          <div className="border-l-4 border-burgundy pl-6 my-10">
            <p className="font-display text-xl text-charcoal italic">
              "Great literature is not just produced by those with access to great institutions.
              It is born in kitchens, on commutes, in the quiet hour before dawn."
            </p>
          </div>

          <p className="text-muted leading-relaxed mb-6">
            {BRAND.name} — मन काव्य — is built around a belief that poetry is not a privilege.
            It is a human instinct. And every person who feels compelled to write deserves
            a dignified, safe and encouraging space to do so.
          </p>
          <p className="text-muted leading-relaxed mb-6">
            We are starting with India and its diaspora because this is where our hearts are,
            and because the richness of Indian poetry — across Hindi, English and a dozen
            other extraordinary languages — has been systematically underserved by existing
            English-language literary platforms.
          </p>
          <p className="text-muted leading-relaxed">
            We are not promising that every poem will be published. We are not offering
            instant fame or guaranteed sales. We are offering something more important:
            a place where your words will be read with care, considered with seriousness,
            and given every chance they deserve.
          </p>
        </div>

        <div className="ornamental-divider">
          <span className="font-serif text-muted text-2xl">❧</span>
        </div>

        <div className="text-center">
          <Link to="/register" className="btn-primary">
            Join {BRAND.name} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
