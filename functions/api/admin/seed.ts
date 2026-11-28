// Temporary: one-shot admin seeder — remove after use
import type { PagesFunction } from '@cloudflare/workers-types'
import type { Env } from '../../../src/lib/types'

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const { secret, email } = await request.json() as { secret: string; email: string }
  if (secret !== 'mk-seed-2026-secret') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
  }
  await env.DB.prepare(
    "UPDATE users SET role = 'admin', email_verified = 1 WHERE email = ?"
  ).bind(email).run()
  const user = await env.DB.prepare('SELECT id, username, role FROM users WHERE email = ?').bind(email).first()
  return new Response(JSON.stringify({ ok: true, user }), { headers: { 'Content-Type': 'application/json' } })
}
