import { json, err, nanoid, requireAdmin, auditLog, type Env } from '../_middleware'

export const onRequest: PagesFunction<Env> = requireAdmin(async (request, env, _ctx, admin) => {
  if (request.method === 'GET') {
    const cycles = await env.DB.prepare('SELECT * FROM publishing_cycles ORDER BY submission_opens_at DESC').all()
    return json({ cycles: cycles.results })
  }

  if (request.method === 'POST') {
    let body: Record<string, unknown>
    try { body = await request.json() as Record<string, unknown> }
    catch { return err('Invalid JSON') }

    const { title, theme, submissionOpensAt, submissionClosesAt, publicationDate, description } = body
    if (!title || !submissionOpensAt || !submissionClosesAt) return err('title, submissionOpensAt, submissionClosesAt required')

    const id = nanoid()
    await env.DB.prepare(`
      INSERT INTO publishing_cycles (id, title, theme, submission_opens_at, submission_closes_at, publication_date, description, status)
      VALUES (?,?,?,?,?,?,?,'upcoming')
    `).bind(id, title, theme ?? null, submissionOpensAt, submissionClosesAt, publicationDate ?? null, description ?? null).run()

    await auditLog(env.DB, 'create_cycle', 'publishing_cycles', { actorId: admin.id, resourceId: id })

    const cycle = await env.DB.prepare('SELECT * FROM publishing_cycles WHERE id = ?').bind(id).first()
    return json({ cycle }, 201)
  }

  return err('Method not allowed', 405)
}) as PagesFunction<Env>
