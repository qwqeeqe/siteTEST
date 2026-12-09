/*
# Create messages table (contact form submissions, single-tenant, no auth)

1. New Tables
- `messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's name from the contact form
  - `contact` (text, not null) — email or telegram handle for the reply
  - `message` (text, not null) — the message body
  - `created_at` (timestamp, defaults to now)
2. Security
- Enable RLS on `messages`.
- Grant INSERT to `anon` + `authenticated` only (visitors submit the form without sign-in).
- No SELECT/UPDATE/DELETE grants: messages are write-only through the Data API, to be read
  by the site owner directly in the database.
- Policies: INSERT allowed for anyone (public contact form), all other verbs denied.
*/

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, contact, message) ON messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_messages" ON messages;
CREATE POLICY "anon_insert_messages"
ON messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
