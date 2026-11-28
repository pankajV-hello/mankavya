import { json, err, type Env } from '../../_middleware'

// GET /api/public/poems/:id — single published poem
export const onRequestGet: PagesFunction<Env> = async ({ params, env }) => {
  const id = String(params.id)
  const poem = await env.DB.prepare(`
    SELECT p.id, p.title, p.content, p.language, p.genre, p.line_count, p.word_count,
           p.published_at, p.created_at,
           u.username, u.full_name, u.pen_name, u.bio
    FROM poems p
    JOIN users u ON u.id = p.user_id
    WHERE p.id = ? AND p.status = 'published' AND p.is_public = 1
      AND p.deleted_at IS NULL AND u.deleted_at IS NULL AND u.is_active = 1
  `).bind(id).first()

  if (!poem) return err('Poem not found', 404)
  return json({ poem })
}
