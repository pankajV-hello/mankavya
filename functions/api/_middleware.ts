// Shared middleware for all API routes

export interface Env {
  DB:              D1Database
  BUCKET:          R2Bucket
  SESSION_SECRET:  string
  TURNSTILE_SECRET?: string
  ADMIN_EMAIL:     string
  RESEND_API_KEY?: string
  SITE_URL:        string
}

export interface AuthenticatedRequest extends Request {
  userId:   string
  userRole: string
}

// CORS headers for Cloudflare Pages same-origin setup
export const CORS_HEADERS = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  })
}

export function err(message: string, status = 400): Response {
  return json({ message }, status)
}

export function nanoid(length = 21): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let id = ''
  const bytes = crypto.getRandomValues(new Uint8Array(length))
  for (const b of bytes) id += chars[b % chars.length]
  return id
}

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const salt    = crypto.getRandomValues(new Uint8Array(16))
  const keyMat  = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits    = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 100_000, hash: 'SHA-256' },
    keyMat, 256
  )
  const saltHex = Array.from(salt).map(b => b.toString(16).padStart(2, '0')).join('')
  const hashHex = Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('')
  return `${saltHex}:${hashHex}`
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  try {
    const [saltHex, hashHex] = stored.split(':')
    const salt    = new Uint8Array(saltHex.match(/.{2}/g)!.map(h => parseInt(h, 16)))
    const encoder = new TextEncoder()
    const keyMat  = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
    const bits    = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: 100_000, hash: 'SHA-256' },
      keyMat, 256
    )
    const newHash = Array.from(new Uint8Array(bits)).map(b => b.toString(16).padStart(2, '0')).join('')
    return newHash === hashHex
  } catch {
    return false
  }
}

export async function getSessionUser(request: Request, db: D1Database): Promise<{ id: string; role: string } | null> {
  const cookie  = request.headers.get('Cookie') ?? ''
  const match   = cookie.match(/session=([^;]+)/)
  if (!match) return null

  const session = await db.prepare(
    'SELECT s.user_id, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id = ? AND s.expires_at > datetime("now") AND u.is_active = 1 AND u.deleted_at IS NULL'
  ).bind(match[1]).first<{ user_id: string; role: string }>()

  return session ? { id: session.user_id, role: session.role } : null
}

type AuthHandler = (req: Request, env: Env, ctx: ExecutionContext, user: { id: string; role: string }) => Promise<Response>

export function requireAuth(handler: AuthHandler): PagesFunction<Env> {
  return async (context) => {
    const { request, env } = context
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS_HEADERS })
    const user = await getSessionUser(request, env.DB)
    if (!user) return err('Authentication required', 401)
    return handler(request, env, context as unknown as ExecutionContext, user)
  }
}

export function requireAdmin(handler: AuthHandler): PagesFunction<Env> {
  return requireAuth(async (req, env, ctx, user) => {
    if (!['admin', 'editor'].includes(user.role)) return err('Forbidden', 403)
    return handler(req, env, ctx, user)
  })
}

export async function auditLog(db: D1Database, action: string, resource: string, opts: {
  actorId?: string; actorRole?: string; resourceId?: string; metadata?: unknown; ip?: string
}) {
  const id = nanoid()
  await db.prepare(
    'INSERT INTO audit_logs (id, actor_id, actor_role, action, resource, resource_id, metadata, ip_address) VALUES (?,?,?,?,?,?,?,?)'
  ).bind(id, opts.actorId ?? null, opts.actorRole ?? null, action, resource, opts.resourceId ?? null,
         opts.metadata ? JSON.stringify(opts.metadata) : null, opts.ip ?? null).run()
}
