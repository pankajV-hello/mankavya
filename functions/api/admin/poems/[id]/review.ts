import { json, err, nanoid, requireAdmin, auditLog, type Env } from '../../../../_middleware'

const VALID_STATUSES = ['initial_review','feedback_required','revised','editorial_approval','anthology_selection','published']

// POST /api/admin/poems/:id/review
export const onRequestPost: PagesFunction<Env> = requireAdmin(async (request, env, _ctx, admin) => {
  const pathParts = new URL(request.url).pathname.split('/')
  const id = pathParts[pathParts.indexOf('poems') + 1]

  const poem = await env.DB.prepare('SELECT id, user_id, status FROM poems WHERE id = ? AND deleted_at IS NULL')
    .bind(id).first<{ id: string; user_id: string; status: string }>()
  if (!poem) return err('Poem not found', 404)

  let body: { newStatus?: string; feedback?: string; commentType?: string }
  try { body = await request.json() as typeof body }
  catch { return err('Invalid JSON') }

  const { newStatus, feedback, commentType } = body

  if (newStatus && !VALID_STATUSES.includes(newStatus)) return err('Invalid status')

  // Update status if provided
  if (newStatus) {
    await env.DB.prepare("UPDATE poems SET status = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(newStatus, id).run()
  }

  // Add feedback comment if provided
  if (feedback?.trim()) {
    const commentId = nanoid()
    await env.DB.prepare(`
      INSERT INTO feedback_comments (id, poem_id, author_id, content, comment_type)
      VALUES (?,?,?,?,?)
    `).bind(commentId, id, admin.id, feedback.trim(), commentType ?? 'editorial').run()
  }

  await auditLog(env.DB, 'review_poem', 'poems', {
    actorId: admin.id, actorRole: admin.role, resourceId: id,
    metadata: { previousStatus: poem.status, newStatus, hasComment: Boolean(feedback) }
  })

  const updated = await env.DB.prepare('SELECT * FROM poems WHERE id = ?').bind(id).first()
  return json({ poem: updated })
}) as PagesFunction<Env>
