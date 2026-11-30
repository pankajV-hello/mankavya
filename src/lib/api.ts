const BASE = '/api'

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }))
    throw new Error((err as { message?: string }).message ?? 'Request failed')
  }

  if (res.status === 204) return {} as T
  return res.json() as Promise<T>
}

export const api = {
  // Auth
  register:      (data: object) => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login:         (data: object) => request('/auth/login',    { method: 'POST', body: JSON.stringify(data) }),
  logout:        ()             => request('/auth/logout',   { method: 'POST' }),
  me:            ()             => request('/auth/me'),
  verifyEmail:   (token: string) => request(`/auth/verify-email?token=${token}`),
  resetRequest:  (email: string) => request('/auth/reset-password/request', { method: 'POST', body: JSON.stringify({ email }) }),
  resetConfirm:  (data: object) => request('/auth/reset-password/confirm',  { method: 'POST', body: JSON.stringify(data) }),

  // Poems
  getPoems:      ()             => request('/poems'),
  createPoem:    (data: object) => request<{poem: unknown}>('/poems', { method: 'POST', body: JSON.stringify(data) }).then(r => r.poem),
  getPoem:       (id: string)   => request(`/poems/${id}`),
  updatePoem:    (id: string, data: object) => request<{poem: unknown}>(`/poems/${id}`, { method: 'PUT', body: JSON.stringify(data) }).then(r => r.poem),
  deletePoem:    (id: string)   => request(`/poems/${id}`, { method: 'DELETE' }),
  submitPoem:    (id: string)   => request(`/poems/${id}/submit`, { method: 'POST' }),
  getPoemVersions: (id: string) => request(`/poems/${id}/versions`),

  // Profile
  getProfile:    ()             => request('/users/profile'),
  updateProfile: (data: object) => request('/users/profile', { method: 'PUT', body: JSON.stringify(data) }),
  uploadAvatar:  (file: File)   => {
    const form = new FormData()
    form.append('avatar', file)
    return fetch(`${BASE}/users/avatar`, { method: 'POST', credentials: 'include', body: form }).then(r => r.json())
  },

  // Public
  getPublishedPoems: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : ''
    return request(`/public/poems${qs}`)
  },
  getPublicPoem:    (id: string)       => request(`/public/poems/${id}`),
  getPublishedPoet: (username: string) => request(`/public/poets/${username}`),
  getAnthologies:   ()                 => request('/public/anthologies'),

  // Admin
  adminStats:    ()             => request('/admin/stats'),
  adminPoets:    ()             => request('/admin/poets'),
  adminPoet:     (id: string)   => request(`/admin/poets/${id}`),
  adminPoems:    (status?: string) => request(`/admin/poems${status ? '?status=' + status : ''}`),
  adminReviewPoem: (id: string, data: object) => request(`/admin/poems/${id}/review`, { method: 'POST', body: JSON.stringify(data) }),
  adminCycles:   ()             => request('/admin/publishing-cycles'),
  adminCreateCycle: (data: object) => request('/admin/publishing-cycles', { method: 'POST', body: JSON.stringify(data) }),
  adminCreateAnthology: (data: object) => request('/admin/anthologies', { method: 'POST', body: JSON.stringify(data) }),

  // User management
  adminUser:         (id: string)             => request(`/admin/users/${id}`),
  adminSetUserRole:  (id: string, role: string)       => request(`/admin/users/${id}/role`,   { method: 'PUT', body: JSON.stringify({ role }) }),
  adminSetUserStatus:(id: string, is_active: boolean, reason?: string) => request(`/admin/users/${id}/status`, { method: 'PUT', body: JSON.stringify({ is_active, reason }) }),
}
