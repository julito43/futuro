import type Database from "better-sqlite3";

/** Create the intelligence tables and indexes without touching existing task data. */
export function initializeIntelligenceSchema(db: Database.Database): void {
  db.exec(`CREATE TABLE IF NOT EXISTS intelligence_sources (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS intelligence_articles (
  id TEXT PRIMARY KEY,
  source_id TEXT NOT NULL REFERENCES intelligence_sources(id),
  external_id TEXT,
  title TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  published_at TEXT,
  collected_at TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  classification TEXT NOT NULL CHECK (classification IN ('fact','estimate','opinion','unclassified')),
  confidence REAL CHECK (confidence IS NULL OR (confidence >= 0 AND confidence <= 1)),
  confidence_note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS intelligence_articles_published_idx ON intelligence_articles(published_at);
CREATE INDEX IF NOT EXISTS intelligence_articles_category_idx ON intelligence_articles(category);
CREATE TABLE IF NOT EXISTS intelligence_runs (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('running','completed','failed','partial')),
  started_at TEXT NOT NULL,
  finished_at TEXT,
  summary TEXT NOT NULL DEFAULT '',
  error TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS intelligence_runs_started_idx ON intelligence_runs(started_at);
CREATE TABLE IF NOT EXISTS intelligence_reports (
  id TEXT PRIMARY KEY,
  run_id TEXT REFERENCES intelligence_runs(id),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS intelligence_reports_created_idx ON intelligence_reports(created_at);

  `);
}
