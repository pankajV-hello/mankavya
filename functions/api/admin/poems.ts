import { json, err, nanoid, requireAdmin, auditLog, type Env } from '../_middleware'

// GET  /api/admin/poems          — list all poems with optional status filter
// POST /api/admin/poems/:id/review — add feedback / change status
export const onRequestGet: PagesFunction<Env> = requireAdmin(async (request, env) => {
  const url    = new URL(request.url)
  const status = url.searchParams.get('status')

  const query = status
    ? 'SELECT p.*, u.full_name, u.pen_name, u.username FROM poems p JOIN users u ON u.id = p.user_id WHERE p.deleted_at IS NULL AND p.status = ? ORDER BY p.updated_at DESC'
    : 'SELECT p.*, u.full_name, u.pen_name, u.username FROM poems p JOIN users u ON u.id = p.user_id WHERE p.deleted_at IS NULL ORDER BY p.updated_at DESC LIMIT 200'

  const rows = status
    ? await env.DB.prepare(query).bind(status).all()
    : await env.DB.prepare(query).all()

  return json({ poems: rows.results })
}) as PagesFunction<Env>
