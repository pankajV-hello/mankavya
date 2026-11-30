import { json, err, requireAdmin, type Env } from '../../_middleware'

function getUserId(request: Request): string {
  const parts = new URL(request.url).pathname.split('/')
  const idx = parts.indexOf('users')
  return idx >= 0 ? (parts[idx + 1] ?? '') : ''
}

// GET /api/admin/users/:id — full profile + poems + sessions + audit log
export const onRequestGet: PagesFunction<Env> = requireAdmin(async (request, env) => {
  const id = getUserId(request)
  if (!id) return err('id required', 400)

  const [user, poems, sessions, audit] = await Promise.all([
    env.DB.prepare(`
      SELECT id, email, username, full_name, pen_name, display_name, bio, role,
             is_active, is_verified, is_public, membership_status,
             preferred_language, city, state, country, website,
             login_attempts, locked_until, last_login_at,
             created_at, updated_at, deleted_at,
             consent_terms, consent_privacy, consent_copyright, consent_date
      FROM users WHERE id = ? AND deleted_at IS NULL
    `).bind(id).first(),

    env.DB.prepare(`
      SELECT id, title, language, genre, status, is_public,
             line_count, word_count, created_at, updated_at, published_at
      FROM poems WHERE user_id = ? AND deleted_at IS NULL
      ORDER BY updated_at DESC LIMIT 50
    `).bind(id).all(),

    env.DB.prepare(`
      SELECT id, ip_address, user_agent, created_at, expires_at,
             CASE WHEN expires_at > datetime('now') THEN 1 ELSE 0 END as is_active
      FROM sessions WHERE user_id = ?
      ORDER BY created_at DESC LIMIT 20
    `).bind(id).all(),

    env.DB.prepare(`
      SELECT id, actor_id, actor_role, action, resource, resource_id, metadata, ip_address, created_at
      FROM audit_logs
      WHERE actor_id = ? OR resource_id = ?
      ORDER BY created_at DESC LIMIT 100
    `).bind(id, id).all(),
  ])

  if (!user) return err('User not found', 404)
  return json({ user, poems: poems.results, sessions: sessions.results, audit: audit.results })
})
