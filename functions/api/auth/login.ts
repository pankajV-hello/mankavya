import { json, err, nanoid, verifyPassword, auditLog, type Env } from '../_middleware'

const MAX_ATTEMPTS = 10
const LOCKOUT_MIN  = 15

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: { email?: string; password?: string }
  try { body = await request.json() as { email?: string; password?: string } }
  catch { return err('Invalid JSON') }

  const { email, password } = body
  if (!email || !password) return err('Email and password required')

  const user = await env.DB.prepare(`
    SELECT id, email, password_hash, role, full_name, pen_name, is_verified, is_active, membership_status,
           login_attempts, locked_until, deleted_at
    FROM users WHERE email = ?
  `).bind(email).first<{
    id: string; email: string; password_hash: string; role: string; full_name: string;
    pen_name: string | null; is_verified: number; is_active: number; membership_status: string;
    login_attempts: number; locked_until: string | null; deleted_at: string | null
  }>()

  // Always take the same path to prevent timing attacks revealing email existence
  if (!user || user.deleted_at) {
    await new Promise(r => setTimeout(r, 200 + Math.random() * 100))
    return err('Invalid email or password', 401)
  }

  if (!user.is_active) return err('This account has been suspended. Please contact support.', 403)

  // Lockout check
  if (user.locked_until && new Date(user.locked_until) > new Date()) {
    return err(`Too many attempts. Try again after ${LOCKOUT_MIN} minutes.`, 429)
  }

  const valid = await verifyPassword(password, user.password_hash)

  if (!valid) {
    const newAttempts = (user.login_attempts ?? 0) + 1
    const lockUntil   = newAttempts >= MAX_ATTEMPTS
      ? new Date(Date.now() + LOCKOUT_MIN * 60 * 1000).toISOString()
      : null
    await env.DB.prepare('UPDATE users SET login_attempts = ?, locked_until = ? WHERE id = ?')
      .bind(newAttempts, lockUntil, user.id).run()
    return err('Invalid email or password', 401)
  }

  // Reset attempts on success
  await env.DB.prepare('UPDATE users SET login_attempts = 0, locked_until = NULL, last_login_at = datetime("now") WHERE id = ?')
    .bind(user.id).run()

  // Create session (7 days)
  const sessionId = nanoid(32)
  const expires   = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  await env.DB.prepare('INSERT INTO sessions (id, user_id, expires_at, user_agent, ip_address) VALUES (?,?,?,?,?)')
    .bind(sessionId, user.id, expires, request.headers.get('User-Agent') ?? null, request.headers.get('CF-Connecting-IP') ?? null).run()

  await auditLog(env.DB, 'login', 'users', { actorId: user.id, actorRole: user.role, ip: request.headers.get('CF-Connecting-IP') ?? undefined })

  const cookieOpts = `Path=/; HttpOnly; Secure; SameSite=Strict; Expires=${new Date(expires).toUTCString()}`

  return new Response(JSON.stringify({
    user: {
      id: user.id, email: user.email, username: null, role: user.role,
      fullName: user.full_name, penName: user.pen_name,
      isVerified: Boolean(user.is_verified), membershipStatus: user.membership_status,
    }
  }), {
    status: 200,
    headers: {
      'Content-Type':  'application/json',
      'Set-Cookie':    `session=${sessionId}; ${cookieOpts}`,
    },
  })
}
