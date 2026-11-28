-- ManKavya — Seed Data for Development
-- Creates an admin account and a sample publishing cycle

-- Admin account (password: Admin@ManKavya2026 — CHANGE BEFORE PRODUCTION)
-- Password hash below is PBKDF2-SHA256 of "Admin@ManKavya2026"
-- ⚠️  RUN ONLY IN DEVELOPMENT. Use the proper admin provisioning script for production.
INSERT OR IGNORE INTO users (
  id, email, username, password_hash, full_name, pen_name, role,
  is_verified, is_active, membership_status,
  consent_terms, consent_privacy, consent_copyright
) VALUES (
  'admin-001',
  'admin@mankavya.com',
  'mankavya_admin',
  'PLACEHOLDER_HASH_SET_VIA_PROVISIONING_SCRIPT',
  'ManKavya Administrator',
  'The Editor',
  'admin',
  1, 1, 'active',
  1, 1, 1
);

-- First publishing cycle
INSERT OR IGNORE INTO publishing_cycles (
  id, title, theme, submission_opens_at, submission_closes_at,
  publication_date, status, description
) VALUES (
  'cycle-001',
  'Anthology I — Voices Unheard',
  'First words, found voices',
  '2026-11-01T00:00:00Z',
  '2027-03-31T23:59:59Z',
  '2027-05-15T00:00:00Z',
  'open',
  'Our inaugural anthology celebrating poets who have never been published. We are looking for poems in Hindi and English that speak of life as it is lived — with its joy, grief, longing and wonder.'
);

UPDATE system_settings SET value = 'cycle-001' WHERE key = 'current_cycle_id';
