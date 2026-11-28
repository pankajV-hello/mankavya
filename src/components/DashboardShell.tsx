import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, PenLine, BookOpen, Send, User, Settings, LogOut,
  ChevronRight, Shield
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Navbar from './Navbar'

const NAV = [
  { to: '/dashboard',              label: 'Overview',    icon: LayoutDashboard },
  { to: '/dashboard/studio',       label: 'Write',       icon: PenLine },
  { to: '/dashboard/library',      label: 'My Library',  icon: BookOpen },
  { to: '/dashboard/submissions',  label: 'Submissions', icon: Send },
  { to: '/dashboard/profile',      label: 'My Profile',  icon: User },
]

const ADMIN_NAV = [
  { to: '/admin',          label: 'Overview',  icon: LayoutDashboard },
  { to: '/admin/poems',    label: 'Poems',     icon: BookOpen },
  { to: '/admin/poets',    label: 'Poets',     icon: User },
  { to: '/admin/cycles',   label: 'Cycles',    icon: Send },
]

export default function DashboardShell({ children, title }: { children: React.ReactNode; title?: string }) {
  const { user, logout } = useAuth()
  const navigate         = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen flex flex-col paper-bg">
      <Navbar />
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-56 border-r border-parchment-border bg-parchment/40 py-6 flex-shrink-0">
          <nav className="flex-1 px-3 space-y-0.5">
            {NAV.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 font-sans text-sm transition-colors rounded-none ${
                    isActive
                      ? 'bg-burgundy/10 text-burgundy font-medium'
                      : 'text-muted hover:text-charcoal hover:bg-parchment'
                  }`
                }
              >
                <item.icon size={15} />
                {item.label}
              </NavLink>
            ))}

            {(user?.role === 'admin' || user?.role === 'editor') && (
              <>
                <div className="border-t border-parchment-border my-3" />
                <p className="px-3 py-1 font-sans text-xs font-semibold text-muted uppercase tracking-wider">Admin</p>
                {ADMIN_NAV.map(item => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/admin'}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2.5 font-sans text-sm transition-colors rounded-none ${
                        isActive ? 'bg-burgundy/10 text-burgundy font-medium' : 'text-muted hover:text-charcoal hover:bg-parchment'
                      }`
                    }
                  >
                    <item.icon size={15} />
                    {item.label}
                  </NavLink>
                ))}
              </>
            )}
          </nav>

          <div className="px-3 mt-4 border-t border-parchment-border pt-4">
            <div className="flex items-center gap-2 px-3 py-2 mb-1">
              <div className="w-7 h-7 bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                <span className="font-display text-xs text-burgundy">
                  {(user?.penName ?? user?.fullName ?? '?').charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-sans text-xs font-medium text-charcoal truncate">
                  {user?.penName ?? user?.fullName}
                </p>
                <p className="font-sans text-xs text-muted truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 font-sans text-xs text-muted hover:text-charcoal transition-colors"
            >
              <LogOut size={13} /> Sign Out
            </button>
          </div>
        </aside>

        {/* Mobile nav */}
        <div className="md:hidden w-full overflow-x-auto border-b border-parchment-border bg-parchment/40">
          <div className="flex px-4 py-2 gap-1">
            {NAV.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 font-sans text-xs whitespace-nowrap transition-colors ${
                    isActive ? 'text-burgundy font-medium' : 'text-muted'
                  }`
                }
              >
                <item.icon size={13} />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
