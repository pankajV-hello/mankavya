import { json, err, getSessionUser, type Env } from '../_middleware'

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const session = await getSessionUser(request, env.DB)
  if (!session) return err('Not authenticated', 401)

  const user = await env.DB.prepare(`
    SELECT id, email, username, full_name, pen_name, bio, city, country,
           preferred_language, avatar_url, role, is_public, is_verified, membership_status, created_at
    FROM users WHERE id = ?
  `).bind(session.id).first<{
    id: string; email: string; username: string; full_name: string; pen_name: string | null;
    bio: string | null; city: string | null; country: string | null; preferred_language: string | null;
    avatar_url: string | null; role: string; is_public: number; is_verified: number;
    membership_status: string; created_at: string
  }>()

  if (!user) return err('User not found', 404)

  return json({
    user: {
      id: user.id, email: user.email, username: user.username,
      fullName: user.full_name, penName: user.pen_name, bio: user.bio,
      city: user.city, country: user.country, preferredLanguage: user.preferred_language,
      avatarUrl: user.avatar_url, role: user.role,
      isPublic: Boolean(user.is_public), isVerified: Boolean(user.is_verified),
      membershipStatus: user.membership_status, createdAt: user.created_at,
    }
  })
}
