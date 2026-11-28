// Central brand configuration — change once, reflects everywhere
export const BRAND = {
  name: 'ManKavya',
  nameHindi: 'मन काव्य',
  tagline: 'Every poem deserves a chance to be heard.',
  taglineHindi: 'हर कविता को सुने जाने का अधिकार है।',
  description:
    'A home for poets who have never been published. Write, preserve, refine and share your poetry with the world.',
  domain: 'mankavya.com',
  url: 'https://www.mankavya.com',
  email: 'hello@mankavya.com',
  social: {
    twitter: '@mankavya',
    instagram: '@mankavya',
  },
} as const

export const PUBLISHING = {
  cycleMonths: 5,
  anthologyMinPoems: 20,
  anthologyMaxPoems: 50,
  royaltyAuthorPct: 98,
  royaltyPlatformPct: 2,
} as const

export const PRICING = {
  monthlyUSD: 2,
  monthlyINR: 149,
  yearlyUSD: 20,
  yearlyINR: 1499,
} as const

export const LANGUAGES = [
  { code: 'hi', label: 'हिन्दी', labelEn: 'Hindi', script: 'Devanagari', active: true },
  { code: 'en', label: 'English', labelEn: 'English', script: 'Latin', active: true },
  { code: 'bn', label: 'বাংলা', labelEn: 'Bengali', script: 'Bengali', active: false },
  { code: 'mr', label: 'मराठी', labelEn: 'Marathi', script: 'Devanagari', active: false },
  { code: 'gu', label: 'ગુજરાતી', labelEn: 'Gujarati', script: 'Gujarati', active: false },
  { code: 'pa', label: 'ਪੰਜਾਬੀ', labelEn: 'Punjabi', script: 'Gurmukhi', active: false },
  { code: 'ta', label: 'தமிழ்', labelEn: 'Tamil', script: 'Tamil', active: false },
  { code: 'te', label: 'తెలుగు', labelEn: 'Telugu', script: 'Telugu', active: false },
  { code: 'kn', label: 'ಕನ್ನಡ', labelEn: 'Kannada', script: 'Kannada', active: false },
  { code: 'ml', label: 'മലയാളം', labelEn: 'Malayalam', script: 'Malayalam', active: false },
] as const

export const POEM_STATUSES = [
  { key: 'draft',               label: 'Draft',               color: 'muted' },
  { key: 'submitted',           label: 'Submitted',           color: 'terra' },
  { key: 'initial_review',      label: 'Initial Review',      color: 'terra' },
  { key: 'feedback_required',   label: 'Feedback Required',   color: 'burgundy' },
  { key: 'revised',             label: 'Revised',             color: 'terra' },
  { key: 'editorial_approval',  label: 'Editorial Approval',  color: 'terra' },
  { key: 'anthology_selection', label: 'Anthology Selection', color: 'burgundy' },
  { key: 'published',           label: 'Published',           color: 'burgundy' },
] as const
