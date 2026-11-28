-- ManKavya — Initial Database Schema
-- Cloudflare D1 (SQLite-compatible)
-- Migration 001

PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;

-- ═══════════════════════════════════════════════════════════
-- users
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS users (
  id                TEXT    PRIMARY KEY NOT NULL,
  email             TEXT    UNIQUE NOT NULL,
  username          TEXT    UNIQUE NOT NULL,
  password_hash     TEXT    NOT NULL,
  full_name         TEXT    NOT NULL,
  pen_name          TEXT,
  bio               TEXT,
  phone             TEXT,
  city              TEXT,
  state             TEXT,
  country           TEXT    DEFAULT 'India',
  preferred_language TEXT   DEFAULT 'hi',
  avatar_url        TEXT,
  role              TEXT    NOT NULL DEFAULT 'poet' CHECK (role IN ('poet','reviewer','editor','admin')),
  is_public         INTEGER NOT NULL DEFAULT 1,
  is_verified       INTEGER NOT NULL DEFAULT 0,
  is_active         INTEGER NOT NULL DEFAULT 1,
  membership_status TEXT    NOT NULL DEFAULT 'free' CHECK (membership_status IN ('free','pilot','active','suspended')),
  consent_terms     INTEGER NOT NULL DEFAULT 0,
  consent_privacy   INTEGER NOT NULL DEFAULT 0,
  consent_copyright INTEGER NOT NULL DEFAULT 0,
  consent_version   TEXT    DEFAULT '1.0',
  consent_date      TEXT,
  email_verify_token TEXT,
  email_verify_expires TEXT,
  reset_token       TEXT,
  reset_token_expires TEXT,
  login_attempts    INTEGER NOT NULL DEFAULT 0,
  locked_until      TEXT,
  last_login_at     TEXT,
  created_at        TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at        TEXT    NOT NULL DEFAULT (datetime('now')),
  deleted_at        TEXT
);

CREATE INDEX IF NOT EXISTS idx_users_email     ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username  ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_role      ON users(role);

-- ═══════════════════════════════════════════════════════════
-- sessions
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY NOT NULL,
  user_id    TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  user_agent TEXT,
  ip_address TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);

-- ═══════════════════════════════════════════════════════════
-- poems
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS poems (
  id            TEXT    PRIMARY KEY NOT NULL,
  user_id       TEXT    NOT NULL,
  title         TEXT    NOT NULL DEFAULT 'Untitled',
  content       TEXT    NOT NULL DEFAULT '',
  language      TEXT    NOT NULL DEFAULT 'hi',
  genre         TEXT,
  status        TEXT    NOT NULL DEFAULT 'draft'
                CHECK (status IN ('draft','submitted','initial_review','feedback_required',
                                  'revised','editorial_approval','anthology_selection','published')),
  editor_notes  TEXT,
  is_public     INTEGER NOT NULL DEFAULT 0,
  word_count    INTEGER NOT NULL DEFAULT 0,
  line_count    INTEGER NOT NULL DEFAULT 0,
  version_num   INTEGER NOT NULL DEFAULT 1,
  created_at    TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT    NOT NULL DEFAULT (datetime('now')),
  submitted_at  TEXT,
  approved_at   TEXT,
  published_at  TEXT,
  deleted_at    TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_poems_user_id  ON poems(user_id);
CREATE INDEX IF NOT EXISTS idx_poems_status   ON poems(status);
CREATE INDEX IF NOT EXISTS idx_poems_language ON poems(language);
CREATE INDEX IF NOT EXISTS idx_poems_public   ON poems(is_public);

-- ═══════════════════════════════════════════════════════════
-- poem_versions  (revision history)
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS poem_versions (
  id             TEXT PRIMARY KEY NOT NULL,
  poem_id        TEXT NOT NULL,
  version_number INTEGER NOT NULL,
  title          TEXT,
  content        TEXT NOT NULL,
  change_note    TEXT,
  created_by     TEXT NOT NULL,
  created_at     TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (poem_id)    REFERENCES poems(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_poem_versions_poem_id ON poem_versions(poem_id);

-- ═══════════════════════════════════════════════════════════
-- feedback_comments
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS feedback_comments (
  id           TEXT PRIMARY KEY NOT NULL,
  poem_id      TEXT NOT NULL,
  author_id    TEXT NOT NULL,
  content      TEXT NOT NULL,
  comment_type TEXT NOT NULL DEFAULT 'editorial'
               CHECK (comment_type IN ('private','editorial','suggestion','approval','rejection')),
  is_resolved  INTEGER NOT NULL DEFAULT 0,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (poem_id)   REFERENCES poems(id) ON DELETE CASCADE,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_feedback_poem_id ON feedback_comments(poem_id);

-- ═══════════════════════════════════════════════════════════
-- publishing_cycles
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS publishing_cycles (
  id                    TEXT PRIMARY KEY NOT NULL,
  title                 TEXT NOT NULL,
  theme                 TEXT,
  submission_opens_at   TEXT NOT NULL,
  submission_closes_at  TEXT NOT NULL,
  publication_date      TEXT,
  status                TEXT NOT NULL DEFAULT 'upcoming'
                        CHECK (status IN ('upcoming','open','reviewing','closed','published')),
  description           TEXT,
  created_at            TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at            TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ═══════════════════════════════════════════════════════════
-- anthologies
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS anthologies (
  id               TEXT    PRIMARY KEY NOT NULL,
  cycle_id         TEXT,
  title            TEXT    NOT NULL,
  edition          INTEGER NOT NULL DEFAULT 1,
  theme            TEXT,
  cover_image_url  TEXT,
  status           TEXT    NOT NULL DEFAULT 'draft'
                   CHECK (status IN ('draft','editorial','ready','published')),
  publication_date TEXT,
  isbn             TEXT,
  description      TEXT,
  created_at       TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at       TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (cycle_id) REFERENCES publishing_cycles(id) ON DELETE SET NULL
);

-- ═══════════════════════════════════════════════════════════
-- anthology_poems  (selected poems in an anthology)
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS anthology_poems (
  id               TEXT    PRIMARY KEY NOT NULL,
  anthology_id     TEXT    NOT NULL,
  poem_id          TEXT    NOT NULL,
  poet_id          TEXT    NOT NULL,
  sort_order       INTEGER NOT NULL DEFAULT 0,
  permission_given INTEGER NOT NULL DEFAULT 0,
  permission_date  TEXT,
  permission_version TEXT,
  royalty_pct      REAL    NOT NULL DEFAULT 0,
  created_at       TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (anthology_id, poem_id),
  FOREIGN KEY (anthology_id) REFERENCES anthologies(id) ON DELETE CASCADE,
  FOREIGN KEY (poem_id)      REFERENCES poems(id)       ON DELETE RESTRICT,
  FOREIGN KEY (poet_id)      REFERENCES users(id)       ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_anthology_poems_anthology ON anthology_poems(anthology_id);
CREATE INDEX IF NOT EXISTS idx_anthology_poems_poet      ON anthology_poems(poet_id);

-- ═══════════════════════════════════════════════════════════
-- author_permissions  (granular per-use consent)
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS author_permissions (
  id               TEXT PRIMARY KEY NOT NULL,
  user_id          TEXT NOT NULL,
  poem_id          TEXT,
  permission_type  TEXT NOT NULL
                   CHECK (permission_type IN (
                     'store_review','critique_share','public_website',
                     'print_anthology','digital_anthology','audio_recitation',
                     'commercial_license'
                   )),
  granted          INTEGER NOT NULL DEFAULT 0,
  granted_at       TEXT,
  revoked_at       TEXT,
  agreement_version TEXT NOT NULL DEFAULT '1.0',
  created_at       TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (poem_id) REFERENCES poems(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_permissions_user ON author_permissions(user_id);
CREATE INDEX IF NOT EXISTS idx_permissions_poem ON author_permissions(poem_id);

-- ═══════════════════════════════════════════════════════════
-- memberships
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS memberships (
  id              TEXT PRIMARY KEY NOT NULL,
  user_id         TEXT NOT NULL UNIQUE,
  plan            TEXT NOT NULL DEFAULT 'free'
                  CHECK (plan IN ('free','monthly','annual','complimentary')),
  status          TEXT NOT NULL DEFAULT 'active'
                  CHECK (status IN ('active','cancelled','expired','suspended')),
  starts_at       TEXT NOT NULL,
  expires_at      TEXT,
  currency        TEXT DEFAULT 'INR',
  amount          REAL DEFAULT 0,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  notes           TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ═══════════════════════════════════════════════════════════
-- royalty_records  (future)
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS royalty_records (
  id                TEXT  PRIMARY KEY NOT NULL,
  anthology_id      TEXT  NOT NULL,
  poet_id           TEXT  NOT NULL,
  period_start      TEXT  NOT NULL,
  period_end        TEXT  NOT NULL,
  sales_quantity    INTEGER NOT NULL DEFAULT 0,
  gross_revenue     REAL    NOT NULL DEFAULT 0,
  printing_costs    REAL    NOT NULL DEFAULT 0,
  retailer_commission REAL  NOT NULL DEFAULT 0,
  taxes             REAL    NOT NULL DEFAULT 0,
  payment_fees      REAL    NOT NULL DEFAULT 0,
  distributable     REAL    NOT NULL DEFAULT 0,
  author_royalty_pct REAL   NOT NULL DEFAULT 98,
  author_royalty    REAL    NOT NULL DEFAULT 0,
  platform_share    REAL    NOT NULL DEFAULT 0,
  payment_status    TEXT    NOT NULL DEFAULT 'pending'
                    CHECK (payment_status IN ('pending','processing','paid','held')),
  paid_at           TEXT,
  currency          TEXT    NOT NULL DEFAULT 'INR',
  notes             TEXT,
  created_at        TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (anthology_id) REFERENCES anthologies(id) ON DELETE RESTRICT,
  FOREIGN KEY (poet_id)      REFERENCES users(id)       ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_royalties_poet ON royalty_records(poet_id);

-- ═══════════════════════════════════════════════════════════
-- notifications
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS notifications (
  id         TEXT    PRIMARY KEY NOT NULL,
  user_id    TEXT    NOT NULL,
  type       TEXT    NOT NULL,
  title      TEXT    NOT NULL,
  body       TEXT,
  link       TEXT,
  is_read    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);

-- ═══════════════════════════════════════════════════════════
-- audit_logs
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS audit_logs (
  id          TEXT PRIMARY KEY NOT NULL,
  actor_id    TEXT,
  actor_role  TEXT,
  action      TEXT NOT NULL,
  resource    TEXT NOT NULL,
  resource_id TEXT,
  metadata    TEXT,
  ip_address  TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_audit_actor    ON audit_logs(actor_id);
CREATE INDEX IF NOT EXISTS idx_audit_resource ON audit_logs(resource, resource_id);
CREATE INDEX IF NOT EXISTS idx_audit_created  ON audit_logs(created_at);

-- ═══════════════════════════════════════════════════════════
-- system_settings
-- ═══════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS system_settings (
  key        TEXT PRIMARY KEY NOT NULL,
  value      TEXT NOT NULL,
  updated_by TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Default settings
INSERT OR IGNORE INTO system_settings (key, value) VALUES
  ('brand_name',               'ManKavya'),
  ('brand_name_hindi',         'मन काव्य'),
  ('brand_domain',             'mankavya.com'),
  ('submissions_open',         '1'),
  ('current_cycle_id',         ''),
  ('maintenance_mode',         '0'),
  ('registration_open',        '1'),
  ('max_poems_per_poet',       '500'),
  ('royalty_author_pct',       '98'),
  ('agreement_version',        '1.0');
