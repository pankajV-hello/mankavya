import { json, err, nanoid, hashPassword, type Env, auditLog } from '../_middleware'

function validateEmail(e: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) }
function validateUsername(u: string) { return /^[a-z0-9_]{3,30}$/.test(u) }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Record<string, unknown>
  try { body = await request.json() as Record<string, unknown> }
  catch { return err('Invalid JSON') }

  const { fullName, penName, email, username, password, phone, city, state, country,
          preferredLanguage, bio, isPublic, consentTerms, consentPrivacy, consentCopyright } = body

  if (!fullName || !email || !username || !password) return err('Required fields missing')
  if (!validateEmail(email as string)) return err('Invalid email address')
  if (!validateUsername(username as string)) return err('Username must be 3–30 lowercase letters, numbers or underscores')
  if ((password as string).length < 8) return err('Password must be at least 8 characters')
  if (!consentTerms || !consentPrivacy || !consentCopyright) return err('All consents are required')

  // Check uniqueness
  const existing = await env.DB.prepare('SELECT id FROM users WHERE email = ? OR username = ?')
    .bind(email, username).first<{ id: string }>()
  if (existing) return err('An account with this email or username already exists')

  const id           = nanoid()
  const passwordHash = await hashPassword(password as string)
  const verifyToken  = nanoid(32)
  const verifyExp    = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()

  await env.DB.prepare(`
    INSERT INTO users (id, email, username, password_hash, full_name, pen_name, bio, phone, city, state,
      country, preferred_language, is_public, consent_terms, consent_privacy, consent_copyright,
      consent_version, consent_date, email_verify_token, email_verify_expires, role, membership_status)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'1.0',datetime('now'),?,?,?,?)
  `).bind(
    id, email, username, passwordHash, fullName, penName ?? null, bio ?? null,
    phone ?? null, city ?? null, state ?? null, country ?? 'India',
    preferredLanguage ?? 'hi', isPublic ? 1 : 0,
    1, 1, 1, verifyToken, verifyExp, 'poet', 'free'
  ).run()

  await auditLog(env.DB, 'register', 'users', { resourceId: id, ip: request.headers.get('CF-Connecting-IP') ?? undefined })

  // In production: send verification email via Resend API
  // For now, return success with the token for testing
  return json({ message: 'Account created. Please verify your email.', verifyToken }, 201)
}
