import { json, err, requireAdmin, auditLog, type Env } from '../../../_middleware'

function getUserId(request: Request): string {
  const parts = new URL(request.url).pathname.split('/')
  const idx = parts.indexOf('users')
  return idx >= 0 ? (parts[idx + 1] ?? '') : ''
}

const VALID_ROLES = ['poet', 'editor', 'admin'] as const
type Role = typeof VALID_ROLES[number]

// PUT /api/admin/users/:id/role — change a user's role
export const onRequestPut: PagesFunction<Env> = requireAdmin(async (request, env, _ctx, actor) => {
  const id = getUserId(request)
  if (!id) return err('id required', 400)

  let body: { role?: string }
  try { body = await request.json() } catch { return err('Invalid JSON', 400) }

  const role = body.role as Role
  if (!VALID_ROLES.includes(role)) return err(`role must be one of: ${VALID_ROLES.join(', ')}`, 400)

  // Cannot demote another admin unless you are admin yourself
  if (role !== 'admin') {
    const target = await env.DB.prepare('SELECT role FROM users WHERE id = ? AND deleted_at IS NULL').bind(id).first<{ role: string }>()
    if (!target) return err('User not found', 404)
    if (target.role === 'admin' && actor.role !== 'admin') return err('Only admins can demote admins', 403)
  }

  const result = await env.DB.prepare(
    'UPDATE users SET role = ?, updated_at = datetime("now") WHERE id = ? AND deleted_at IS NULL'
  ).bind(role, id).run()

  if (!result.meta.changes) return err('User not found', 404)

  await auditLog(env.DB, 'user.role_changed', 'user', {
    actorId: actor.id, actorRole: actor.role, resourceId: id,
    metadata: { new_role: role },
    ip: request.headers.get('CF-Connecting-IP') ?? undefined,
  })

  return json({ ok: true, role })
})
