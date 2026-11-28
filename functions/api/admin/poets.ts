import { json, err, requireAdmin, type Env } from '../_middleware'

export const onRequestGet: PagesFunction<Env> = requireAdmin(async (_request, env) => {
  const poets = await env.DB.prepare(`
    SELECT u.id, u.email, u.username, u.full_name, u.pen_name, u.role, u.is_active, u.is_verified,
           u.membership_status, u.city, u.country, u.created_at,
           COUNT(p.id) as poem_count
    FROM users u
    LEFT JOIN poems p ON p.user_id = u.id AND p.deleted_at IS NULL
    WHERE u.deleted_at IS NULL
    GROUP BY u.id
    ORDER BY u.created_at DESC
  `).all()

  return json({ poets: poets.results })
}) as PagesFunction<Env>
