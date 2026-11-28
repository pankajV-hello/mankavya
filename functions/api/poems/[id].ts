import { json, err, nanoid, requireAuth, auditLog, type Env } from '../_middleware'

function countLines(text: string) { return text.split('\n').length }
function countWords(text: string) { return text.trim() === '' ? 0 : text.trim().split(/\s+/).length }

export const onRequest: PagesFunction<Env> = requireAuth(async (request, env, ctx, user) => {
  const url    = new URL(request.url)
  const pathId = url.pathname.split('/').filter(Boolean).pop() ?? ''

  // Fetch the poem — ensure it belongs to this user (or admin can read all)
  const poem = await env.DB.prepare('SELECT * FROM poems WHERE id = ? AND deleted_at IS NULL')
    .bind(pathId).first<Record<string, unknown>>()

  if (!poem) return err('Poem not found', 404)

  // Access control: only owner or admin/editor
  if (poem.user_id !== user.id && !['admin', 'editor'].includes(user.role)) {
    return err('Forbidden', 403)
  }

  // GET — full poem including content
  if (request.method === 'GET') {
    return json({ poem })
  }

  // PUT — update (only allowed for drafts or feedback_required by the owner)
  if (request.method === 'PUT') {
    if (poem.user_id !== user.id) return err('Forbidden', 403)
    if (!['draft', 'feedback_required'].includes(String(poem.status))) {
      return err('Only drafts or poems awaiting revision can be edited')
    }

    let body: Record<string, unknown>
    try { body = await request.json() as Record<string, unknown> }
    catch { return err('Invalid JSON') }

    const { title, content, language, genre, editorNotes } = body
    const lines   = countLines(String(content ?? poem.content ?? ''))
    const words   = countWords(String(content ?? poem.content ?? ''))
    const newVer  = Number(poem.version_num ?? 1) + 1

    await env.DB.prepare(`
      UPDATE poems SET title = ?, content = ?, language = ?, genre = ?, editor_notes = ?,
        word_count = ?, line_count = ?, version_num = ?, updated_at = datetime('now')
      WHERE id = ?
    `).bind(
      title ?? poem.title, content ?? poem.content, language ?? poem.language,
      genre ?? poem.genre, editorNotes ?? poem.editor_notes,
      words, lines, newVer, pathId
    ).run()

    // Save version snapshot
    await env.DB.prepare(`
      INSERT INTO poem_versions (id, poem_id, version_number, title, content, change_note, created_by)
      VALUES (?,?,?,?,?,'Author edit',?)
    `).bind(nanoid(), pathId, newVer, title ?? poem.title, content ?? poem.content, user.id).run()

    const updated = await env.DB.prepare('SELECT * FROM poems WHERE id = ?').bind(pathId).first()
    await auditLog(env.DB, 'update_poem', 'poems', { actorId: user.id, resourceId: pathId })
    return json({ poem: updated })
  }

  // DELETE — soft delete, only drafts by owner
  if (request.method === 'DELETE') {
    if (poem.user_id !== user.id) return err('Forbidden', 403)
    if (poem.status !== 'draft') return err('Only draft poems can be deleted')

    await env.DB.prepare("UPDATE poems SET deleted_at = datetime('now') WHERE id = ?").bind(pathId).run()
    await auditLog(env.DB, 'delete_poem', 'poems', { actorId: user.id, resourceId: pathId })
    return json({ message: 'Poem deleted' })
  }

  return err('Method not allowed', 405)
}) as PagesFunction<Env>
