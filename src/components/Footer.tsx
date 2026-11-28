import { Link } from 'react-router-dom'
import { BRAND } from '../config'

export default function Footer() {
  return (
    <footer className="border-t border-parchment-border bg-parchment mt-auto">
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo.svg"
                alt={`${BRAND.name} — ${BRAND.nameHindi}`}
                className="h-10 w-auto"
                style={{ maxWidth: 160 }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
            <p className="font-sans text-sm text-muted leading-relaxed max-w-xs">
              A home for poets who have never been published. Write, preserve and share your poetry with the world.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-charcoal uppercase tracking-widest mb-4">Platform</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/how-it-works',  label: 'How It Works' },
                { to: '/for-poets',     label: 'For Poets' },
                { to: '/publishing',    label: 'Publishing Process' },
                { to: '/anthologies',   label: 'Anthologies' },
                { to: '/critique',      label: 'Critique & Mentorship' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="font-sans text-sm text-muted hover:text-charcoal transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-charcoal uppercase tracking-widest mb-4">About</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/our-story',     label: 'Our Story' },
                { to: '/why',           label: 'Why This Exists' },
                { to: '/royalties',     label: 'Royalties & Rights' },
                { to: '/faq',           label: 'FAQ' },
                { to: '/contact',       label: 'Contact Us' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="font-sans text-sm text-muted hover:text-charcoal transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-charcoal uppercase tracking-widest mb-4">Legal</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/privacy',    label: 'Privacy Policy' },
                { to: '/terms',      label: 'Terms & Conditions' },
                { to: '/copyright',  label: 'Copyright Policy' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="font-sans text-sm text-muted hover:text-charcoal transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link to="/register" className="btn-primary text-xs py-2.5 px-5">Join the Community</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-parchment-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-sans text-xs text-muted">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.url}
          </p>
          <p className="font-sans text-xs text-muted">
            Every poem deserves a chance to be heard.
          </p>
        </div>
      </div>
    </footer>
  )
}
