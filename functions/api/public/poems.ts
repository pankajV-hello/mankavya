import { json, type Env } from '../_middleware'

// GET /api/public/poems — only published, public poems
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url      = new URL(request.url)
  const language = url.searchParams.get('language')
  const genre    = url.searchParams.get('genre')
  const search   = url.searchParams.get('search')

  let query = `
    SELECT p.id, p.title, p.content, p.language, p.genre, p.line_count, p.published_at,
           u.username, u.full_name, u.pen_name
    FROM poems p
    JOIN users u ON u.id = p.user_id
    WHERE p.status = 'published' AND p.is_public = 1
      AND p.deleted_at IS NULL AND u.deleted_at IS NULL AND u.is_active = 1
  `
  const params: string[] = []

  if (language) { query += ' AND p.language = ?'; params.push(language) }
  if (genre)    { query += ' AND p.genre = ?';    params.push(genre) }
  if (search)   { query += ' AND (p.title LIKE ? OR u.pen_name LIKE ? OR u.username LIKE ?)'; params.push(`%${search}%`, `%${search}%`, `%${search}%`) }

  query += ' ORDER BY p.published_at DESC LIMIT 50'

  const stmt = env.DB.prepare(query)
  const rows = params.length ? await stmt.bind(...params).all() : await stmt.all()

  return json({ poems: rows.results })
}
