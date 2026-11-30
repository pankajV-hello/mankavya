import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'

// Pages
import Home          from './pages/Home'
import OurStory      from './pages/OurStory'
import HowItWorks    from './pages/HowItWorks'
import FAQ           from './pages/FAQ'
import ForPoets      from './pages/ForPoets'
import Anthologies   from './pages/Anthologies'
import Royalties     from './pages/Royalties'
import Contact       from './pages/Contact'
import PublicPoetry  from './pages/PublicPoetry'
import PublicPoem    from './pages/PublicPoem'
import PublicPoetProfile from './pages/PublicPoetProfile'
import { PrivacyPolicy, TermsAndConditions, CopyrightPolicy } from './pages/Legal'

// Auth
import Register      from './pages/auth/Register'
import Login         from './pages/auth/Login'
import ForgotPassword from './pages/auth/ForgotPassword'

// Dashboard
import DashboardIndex from './pages/dashboard/Index'
import Studio         from './pages/dashboard/Studio'
import Library        from './pages/dashboard/Library'
import EditPoem       from './pages/dashboard/EditPoem'
import Profile        from './pages/dashboard/Profile'
import Submissions    from './pages/dashboard/Submissions'

// Admin
import AdminDashboard from './pages/admin/Dashboard'
import ReviewPoems    from './pages/admin/ReviewPoems'
import AdminPoets     from './pages/admin/Poets'
import AdminCycles    from './pages/admin/Cycles'
import UserActivity   from './pages/admin/UserActivity'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center paper-bg">
      <div className="text-center">
        <p className="font-display text-2xl text-burgundy mb-2">ManKavya</p>
        <p className="font-devanagari text-muted">मन काव्य</p>
      </div>
    </div>
  )
  if (!user) return <Navigate to="/login" state={{ from: window.location.pathname }} replace />
  return <>{children}</>
}

function RequireAdmin({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  if (!['admin', 'editor'].includes(user.role)) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public layout */}
          <Route element={<Layout />}>
            <Route path="/"               element={<Home />} />
            <Route path="/our-story"      element={<OurStory />} />
            <Route path="/how-it-works"   element={<HowItWorks />} />
            <Route path="/faq"            element={<FAQ />} />
            <Route path="/poetry"         element={<PublicPoetry />} />
            <Route path="/poetry/:id"     element={<PublicPoem />} />
            <Route path="/@:username"     element={<PublicPoetProfile />} />
            <Route path="/privacy"        element={<PrivacyPolicy />} />
            <Route path="/terms"          element={<TermsAndConditions />} />
            <Route path="/copyright"      element={<CopyrightPolicy />} />

            {/* Auth */}
            <Route path="/for-poets"       element={<ForPoets />} />
            <Route path="/anthologies"     element={<Anthologies />} />
            <Route path="/royalties"       element={<Royalties />} />
            <Route path="/contact"         element={<Contact />} />

            <Route path="/register"        element={<Register />} />
            <Route path="/login"           element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
          </Route>

          {/* Dashboard (authenticated) */}
          <Route path="/dashboard" element={<RequireAuth><DashboardIndex /></RequireAuth>} />
          <Route path="/dashboard/studio"       element={<RequireAuth><Studio /></RequireAuth>} />
          <Route path="/dashboard/library"      element={<RequireAuth><Library /></RequireAuth>} />
          <Route path="/dashboard/poems/:id"    element={<RequireAuth><EditPoem /></RequireAuth>} />
          <Route path="/dashboard/submissions"  element={<RequireAuth><Submissions /></RequireAuth>} />
          <Route path="/dashboard/profile"      element={<RequireAuth><Profile /></RequireAuth>} />

          {/* Admin */}
          <Route path="/admin"               element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
          <Route path="/admin/poems"         element={<RequireAdmin><ReviewPoems /></RequireAdmin>} />
          <Route path="/admin/poets"         element={<RequireAdmin><AdminPoets /></RequireAdmin>} />
          <Route path="/admin/cycles"        element={<RequireAdmin><AdminCycles /></RequireAdmin>} />
          <Route path="/admin/users/:id"     element={<RequireAdmin><UserActivity /></RequireAdmin>} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
