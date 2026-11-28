import { json, err, type Env } from '../_middleware'

export const onRequestGet: PagesFunction<Env> = async (ctx) => {
  const env = ctx.env

  const cycles = await env.DB.prepare(`
    SELECT id, title, theme, submission_opens_at, submission_closes_at,
           publication_date, description, status,
           (SELECT COUNT(*) FROM anthology_poems ap JOIN anthologies a ON a.id = ap.anthology_id
            WHERE a.publishing_cycle_id = publishing_cycles.id) as poem_count
    FROM publishing_cycles
    WHERE status IN ('open', 'closed', 'published')
    ORDER BY submission_opens_at DESC
  `).all()

  return json({ cycles: cycles.results })
}
