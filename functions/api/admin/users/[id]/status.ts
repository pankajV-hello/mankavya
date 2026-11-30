import { json, err, requireAdmin, auditLog, type Env } from '../../../_middleware'

function getUserId(request: Request): string {
  const parts = new URL(request.url).pathname.split('/')
  const idx = parts.indexOf('users')
  return idx >= 0 ? (parts[idx + 1] ?? '') : ''
}

// PUT /api/admin/users/:id/status — ban or unban a user
export const onRequestPut: PagesFunction<Env> = requireAdmin(async (request, env, _ctx, actor) => {
  const id = getUserId(request)
  if (!id) return err('id required', 400)

  // Cannot ban yourself
  if (id === actor.id) return err('Cannot change your own status', 400)

  let body: { is_active?: boolean; reason?: string }
  try { body = await request.json() } catch { return err('Invalid JSON', 400) }

  if (typeof body.is_active !== 'boolean') return err('is_active (boolean) is required', 400)

  const target = await env.DB.prepare('SELECT role FROM users WHERE id = ? AND deleted_at IS NULL').bind(id).first<{ role: string }>()
  if (!target) return err('User not found', 404)
  // Only admins can deactivate other admins
  if (target.role === 'admin' && actor.role !== 'admin') return err('Only admins can deactivate admins', 403)

  const result = await env.DB.prepare(
    'UPDATE users SET is_active = ?, updated_at = datetime("now") WHERE id = ? AND deleted_at IS NULL'
  ).bind(body.is_active ? 1 : 0, id).run()

  if (!result.meta.changes) return err('User not found', 404)

  await auditLog(env.DB, body.is_active ? 'user.unbanned' : 'user.banned', 'user', {
    actorId: actor.id, actorRole: actor.role, resourceId: id,
    metadata: { reason: body.reason ?? null },
    ip: request.headers.get('CF-Connecting-IP') ?? undefined,
  })

  return json({ ok: true, is_active: body.is_active })
})
