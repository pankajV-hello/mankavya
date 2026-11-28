import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, PenLine, ChevronDown, LogOut, LayoutDashboard, User } from 'lucide-react'
import { BRAND } from '../config'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate         = useNavigate()
  const [open, setOpen]  = useState(false)
  const [dropOpen, setDropOpen] = useState(false)

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  const links = [
    { to: '/our-story',   label: 'Our Story' },
    { to: '/for-poets',   label: 'For Poets' },
    { to: '/anthologies', label: 'Anthologies' },
    { to: '/poetry',      label: 'Read Poetry' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-sm border-b border-parchment-border">
      <nav className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center group" onClick={() => setOpen(false)}>
            <img
              src="/logo.svg"
              alt={`${BRAND.name} — ${BRAND.nameHindi}`}
              className="h-9 w-auto"
              style={{ maxWidth: 160 }}
              onError={(e) => {
                const img = e.target as HTMLImageElement
                img.style.display = 'none'
                img.insertAdjacentHTML('afterend', `<span class="font-display text-xl text-burgundy">${BRAND.name}</span>`)
              }}
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop auth */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropOpen(p => !p)}
                  className="flex items-center gap-2 font-sans text-sm text-charcoal hover:text-burgundy transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center text-xs font-medium">
                    {(user.penName ?? user.fullName).charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[120px] truncate">{user.penName ?? user.fullName}</span>
                  <ChevronDown size={14} />
                </button>
                {dropOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-48 bg-ivory border border-parchment-border shadow-lg z-20 py-1">
                      <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-parchment transition-colors" onClick={() => setDropOpen(false)}>
                        <LayoutDashboard size={15} /> Dashboard
                      </Link>
                      <Link to="/dashboard/studio" className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-parchment transition-colors" onClick={() => setDropOpen(false)}>
                        <PenLine size={15} /> Write a Poem
                      </Link>
                      <Link to="/dashboard/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-charcoal hover:bg-parchment transition-colors" onClick={() => setDropOpen(false)}>
                        <User size={15} /> My Profile
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm text-burgundy hover:bg-parchment transition-colors" onClick={() => setDropOpen(false)}>
                          <LayoutDashboard size={15} /> Admin Panel
                        </Link>
                      )}
                      <hr className="my-1 border-parchment-border" />
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-muted hover:text-charcoal hover:bg-parchment transition-colors">
                        <LogOut size={15} /> Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
                <Link to="/register" className="btn-primary text-xs py-2.5 px-5">Start Writing</Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-muted hover:text-charcoal"
            onClick={() => setOpen(p => !p)}
            aria-label="Toggle navigation"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-parchment-border bg-ivory">
          <div className="section-container py-4 flex flex-col gap-1">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 font-sans text-sm ${isActive ? 'text-burgundy' : 'text-muted hover:text-charcoal'} transition-colors`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <hr className="my-2 border-parchment-border" />
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="px-3 py-2.5 font-sans text-sm text-charcoal flex items-center gap-2">
                  <LayoutDashboard size={15} /> Dashboard
                </Link>
                <button onClick={() => { handleLogout(); setOpen(false) }} className="px-3 py-2.5 font-sans text-sm text-muted flex items-center gap-2">
                  <LogOut size={15} /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login"    onClick={() => setOpen(false)} className="px-3 py-2.5 font-sans text-sm text-muted">Sign In</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="mt-2 btn-primary text-center text-xs">Start Writing</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
