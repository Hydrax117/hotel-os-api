-- ============================================================
-- DISCOVERY SURVEY RESPONSES — table + RLS + grants
-- Applied via: npx prisma db execute --file prisma/discovery-survey.sql
-- Idempotent: safe to run multiple times.
-- Matches the Prisma model DiscoveryResponse (cuid TEXT id).
-- ============================================================

-- Rebuild in the Prisma-compatible shape (cuid TEXT id, not UUID)
DROP TABLE IF EXISTS "discovery_responses";

CREATE TABLE "discovery_responses" (
  "id"            TEXT NOT NULL,
  "submitted_at"  TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "property_type" TEXT,
  "role"          TEXT,
  "contact"        TEXT,
  "room_count"    INTEGER,
  "answers"       JSONB NOT NULL,
  "user_agent"    TEXT,
  CONSTRAINT "discovery_responses_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "discovery_responses_submitted_at_idx"
  ON "discovery_responses"("submitted_at" DESC);

CREATE INDEX "discovery_responses_property_type_idx"
  ON "discovery_responses"("property_type");

-- Row Level Security: no policies for SELECT, so anon can never read.
-- The API (Prisma, connecting as an authenticated DB role) is the writer;
-- direct anon REST inserts are not needed since the NestJS backend
-- proxies writes.
ALTER TABLE "discovery_responses" ENABLE ROW LEVEL SECURITY;
