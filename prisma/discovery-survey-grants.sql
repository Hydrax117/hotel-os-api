-- ============================================================
-- GRANTS for discovery_responses
-- Run after discovery-survey.sql if the first insert returns
-- "permission denied for schema public".
-- ============================================================

-- Allow anon and authenticated to use the schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Allow anon and authenticated to insert (read is blocked by RLS).
-- Service role bypasses RLS so it can read all rows.
GRANT INSERT ON TABLE "discovery_responses" TO anon, authenticated;
GRANT SELECT, INSERT ON TABLE "discovery_responses" TO service_role;

-- Allow Postgres to use the default UUID sequence
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
