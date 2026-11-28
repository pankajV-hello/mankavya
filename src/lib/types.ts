export interface User {
  id: string
  email: string
  username: string
  fullName: string
  penName?: string
  displayName?: string
  bio?: string
  bioHindi?: string
  location?: string
  website?: string
  city?: string
  country?: string
  preferredLanguage?: string
  avatarUrl?: string
  role: 'poet' | 'reviewer' | 'editor' | 'admin'
  isPublic: boolean
  isVerified: boolean
  membershipStatus: 'free' | 'pilot' | 'active' | 'suspended'
  createdAt: string
}

export interface Poem {
  id: string
  userId: string
  title: string
  content: string
  language: string
  genre?: string
  status: PoemStatus
  editorNotes?: string
  isPublic: boolean
  wordCount: number
  lineCount: number
  createdAt: string
  updatedAt: string
}

export type PoemStatus =
  | 'draft'
  | 'submitted'
  | 'initial_review'
  | 'feedback_required'
  | 'revised'
  | 'editorial_approval'
  | 'anthology_selection'
  | 'published'

export interface PoemVersion {
  id: string
  poemId: string
  content: string
  versionNumber: number
  changeNote?: string
  createdAt: string
}

export interface FeedbackComment {
  id: string
  poemId: string
  authorId: string
  authorName: string
  content: string
  commentType: 'private' | 'editorial' | 'suggestion' | 'approval' | 'rejection'
  createdAt: string
}

export interface PublishingCycle {
  id: string
  title: string
  theme?: string
  submission_opens_at: string
  submission_closes_at: string
  publication_date?: string
  status: 'upcoming' | 'open' | 'reviewing' | 'closed' | 'published'
  created_at: string
}

export interface Anthology {
  id: string
  cycleId: string
  title: string
  edition: number
  theme?: string
  coverImageUrl?: string
  status: 'draft' | 'editorial' | 'ready' | 'published'
  publicationDate?: string
  poemCount: number
  createdAt: string
}

export interface DashboardStats {
  totalPoems: number
  drafts: number
  submitted: number
  underReview: number
  approved: number
  published: number
  upcomingDeadline?: string
}

export interface AdminStats {
  totalPoets: number
  activePoets: number
  totalPoems: number
  newSubmissions: number
  awaitingReview: number
  awaitingRevision: number
  approvedPoems: number
  currentCycle?: PublishingCycle
}

export interface ApiError {
  message: string
  field?: string
}

/** Returns the CSS class for displaying poem text in the correct script. */
export function poemFontClass(languageCode: string): string {
  const map: Record<string, string> = {
    hi: 'poem-text-hindi',
    mr: 'poem-text-marathi',
    bn: 'poem-text-bengali',
    gu: 'poem-text-gujarati',
    pa: 'poem-text-punjabi',
    ta: 'poem-text-tamil',
    te: 'poem-text-telugu',
    kn: 'poem-text-kannada',
    ml: 'poem-text-malayalam',
  }
  return map[languageCode] ?? 'poem-text'
}
