-- Migration 003 — Extended user profile fields
-- Add display_name, bio_hindi, location, website columns

ALTER TABLE users ADD COLUMN display_name TEXT;
ALTER TABLE users ADD COLUMN bio_hindi     TEXT;
ALTER TABLE users ADD COLUMN location      TEXT;
ALTER TABLE users ADD COLUMN website       TEXT;

-- Back-fill display_name from full_name for existing rows
UPDATE users SET display_name = full_name WHERE display_name IS NULL;
