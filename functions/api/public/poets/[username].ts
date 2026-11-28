import { json, err, type Env } from '../../_middleware'

// GET /api/public/poets/:username — public poet profile + their published poems
export const onRequestGet: PagesFunction<Env> = async ({ params, env }) => {
  const username = String(params.username)

  const poet = await env.DB.prepare(`
    SELECT id, username, full_name, pen_name, bio, preferred_language, profile_visibility,
           created_at
    FROM users
    WHERE username = ? AND is_active = 1 AND deleted_at IS NULL
      AND profile_visibility = 'public'
  `).bind(username).first()

  if (!poet) return err('Poet not found', 404)

  const poems = await env.DB.prepare(`
    SELECT id, title, language, genre, line_count, word_count, published_at
    FROM poems
    WHERE user_id = ? AND status = 'published' AND is_public = 1 AND deleted_at IS NULL
    ORDER BY published_at DESC
    LIMIT 20
  `).bind(poet.id).all()

  return json({ poet, poems: poems.results })
}
