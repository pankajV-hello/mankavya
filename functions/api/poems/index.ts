import { json, err, nanoid, requireAuth, auditLog, type Env } from '../_middleware'

function countLines(text: string) { return text.split('\n').length }
function countWords(text: string) { return text.trim() === '' ? 0 : text.trim().split(/\s+/).length }

// GET /api/poems — list the authenticated poet's own poems
// POST /api/poems — create a new poem
export const onRequest: PagesFunction<Env> = requireAuth(async (request, env, _ctx, user) => {
  if (request.method === 'GET') {
    const poems = await env.DB.prepare(`
      SELECT id, title, language, genre, status, is_public, word_count, line_count, created_at, updated_at, submitted_at
      FROM poems WHERE user_id = ? AND deleted_at IS NULL ORDER BY updated_at DESC
    `).bind(user.id).all<{
      id: string; title: string; language: string; genre: string | null;
      status: string; is_public: number; word_count: number; line_count: number;
      created_at: string; updated_at: string; submitted_at: string | null
    }>()

    return json({ poems: poems.results.map(p => ({ ...p, isPublic: Boolean(p.is_public) })) })
  }

  if (request.method === 'POST') {
    let body: Record<string, unknown>
    try { body = await request.json() as Record<string, unknown> }
    catch { return err('Invalid JSON') }

    const { title, content, language, genre, editorNotes } = body
    if (!content) return err('Content is required')

    const id    = nanoid()
    const lines = countLines(String(content ?? ''))
    const words = countWords(String(content ?? ''))

    await env.DB.prepare(`
      INSERT INTO poems (id, user_id, title, content, language, genre, editor_notes, word_count, line_count, status)
      VALUES (?,?,?,?,?,?,?,?,?,'draft')
    `).bind(id, user.id, title ?? 'Untitled', content ?? '', language ?? 'hi', genre ?? null, editorNotes ?? null, words, lines).run()

    // Save version 1
    await env.DB.prepare(`
      INSERT INTO poem_versions (id, poem_id, version_number, title, content, change_note, created_by)
      VALUES (?,?,1,?,?,'Initial save',?)
    `).bind(nanoid(), id, title ?? 'Untitled', content ?? '', user.id).run()

    const poem = await env.DB.prepare('SELECT * FROM poems WHERE id = ?').bind(id).first()

    await auditLog(env.DB, 'create_poem', 'poems', { actorId: user.id, resourceId: id })

    return json({ poem }, 201)
  }

  return err('Method not allowed', 405)
}) as PagesFunction<Env>
