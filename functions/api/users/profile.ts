import { json, err, requireAuth, auditLog, type Env } from '../_middleware'

export const onRequest: PagesFunction<Env> = requireAuth(async (request, env, _ctx, user) => {
  if (request.method === 'GET') {
    const row = await env.DB.prepare(
      `SELECT id, username, email, role, display_name, pen_name, bio, bio_hindi,
              location, website, preferred_language, created_at
       FROM users WHERE id = ? AND deleted_at IS NULL`
    ).bind(user.id).first()

    if (!row) return err('User not found', 404)
    return json({ user: row })
  }

  if (request.method === 'PUT') {
    let body: Record<string, unknown>
    try { body = await request.json() as Record<string, unknown> }
    catch { return err('Invalid JSON') }

    const allowed = ['display_name', 'pen_name', 'bio', 'bio_hindi', 'location', 'website', 'preferred_language']
    const updates: Record<string, string> = {}
    for (const key of allowed) {
      if (key in body) updates[key] = String((body as any)[key] ?? '')
    }

    if (Object.keys(updates).length === 0) return err('No valid fields to update', 400)

    const setClauses = Object.keys(updates).map(k => `${k} = ?`).join(', ')
    const values = [...Object.values(updates), user.id]

    await env.DB.prepare(
      `UPDATE users SET ${setClauses}, updated_at = datetime('now') WHERE id = ?`
    ).bind(...values).run()

    await auditLog(env.DB, 'user.profile_updated', 'user', { actorId: user.id, resourceId: user.id })

    const updated = await env.DB.prepare(
      `SELECT id, username, email, role, display_name, pen_name, bio, bio_hindi,
              location, website, preferred_language FROM users WHERE id = ?`
    ).bind(user.id).first()

    return json({ user: updated })
  }

  return err('Method not allowed', 405)
}) as PagesFunction<Env>
