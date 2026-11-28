import { json, err, requireAdmin, type Env } from '../_middleware'

export const onRequestGet: PagesFunction<Env> = requireAdmin(async (_request, env) => {
  const [poets, poems, cycle] = await Promise.all([
    env.DB.prepare('SELECT COUNT(*) as total, SUM(CASE WHEN is_active=1 THEN 1 ELSE 0 END) as active FROM users WHERE role="poet" AND deleted_at IS NULL').first<{ total: number; active: number }>(),
    env.DB.prepare(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status="submitted" THEN 1 ELSE 0 END) as new_submissions,
        SUM(CASE WHEN status="initial_review" THEN 1 ELSE 0 END) as awaiting_review,
        SUM(CASE WHEN status="feedback_required" THEN 1 ELSE 0 END) as awaiting_revision,
        SUM(CASE WHEN status="editorial_approval" THEN 1 ELSE 0 END) as approved,
        SUM(CASE WHEN status="published" THEN 1 ELSE 0 END) as published
      FROM poems WHERE deleted_at IS NULL
    `).first<{ total: number; new_submissions: number; awaiting_review: number; awaiting_revision: number; approved: number; published: number }>(),
    env.DB.prepare('SELECT * FROM publishing_cycles WHERE status IN ("open","reviewing") ORDER BY submission_opens_at DESC LIMIT 1').first(),
  ])

  return json({
    totalPoets:       poets?.total ?? 0,
    activePoets:      poets?.active ?? 0,
    totalPoems:       poems?.total ?? 0,
    newSubmissions:   poems?.new_submissions ?? 0,
    awaitingReview:   poems?.awaiting_review ?? 0,
    awaitingRevision: poems?.awaiting_revision ?? 0,
    approvedPoems:    poems?.approved ?? 0,
    currentCycle:     cycle ?? null,
  })
}) as PagesFunction<Env>
