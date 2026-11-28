import { json, err, nanoid, requireAuth, auditLog, type Env } from '../../_middleware'

// POST /api/poems/:id/submit
export const onRequestPost: PagesFunction<Env> = requireAuth(async (request, env, _ctx, user) => {
  const pathParts = new URL(request.url).pathname.split('/')
  const id = pathParts[pathParts.indexOf('poems') + 1]

  const poem = await env.DB.prepare('SELECT id, user_id, status, title, content FROM poems WHERE id = ? AND deleted_at IS NULL')
    .bind(id).first<{ id: string; user_id: string; status: string; title: string; content: string }>()

  if (!poem)              return err('Poem not found', 404)
  if (poem.user_id !== user.id) return err('Forbidden', 403)
  if (!['draft', 'feedback_required'].includes(poem.status)) return err('This poem cannot be submitted in its current state')
  if (!poem.title?.trim() || !poem.content?.trim()) return err('Poem must have a title and content before submission')

  const newStatus = poem.status === 'feedback_required' ? 'revised' : 'submitted'

  await env.DB.prepare(`
    UPDATE poems SET status = ?, submitted_at = datetime('now'), updated_at = datetime('now') WHERE id = ?
  `).bind(newStatus, id).run()

  // Create notification for admin
  const cycles = await env.DB.prepare('SELECT id FROM publishing_cycles WHERE status = "open" LIMIT 1').first<{ id: string }>()

  await auditLog(env.DB, 'submit_poem', 'poems', {
    actorId: user.id, resourceId: id,
    metadata: { previousStatus: poem.status, newStatus }
  })

  return json({ message: 'Poem submitted successfully', status: newStatus })
}) as PagesFunction<Env>
