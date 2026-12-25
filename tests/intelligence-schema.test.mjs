import test from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { initializeIntelligenceSchema } from "../lib/intelligence-schema.mjs";

function createDb() {
  const db = new Database(":memory:");
  db.pragma("foreign_keys = ON");
  initializeIntelligenceSchema(db);
  return db;
}

test("creates intelligence tables idempotently", () => {
  const db = createDb();
  assert.doesNotThrow(() => initializeIntelligenceSchema(db));
  const names = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map(row => row.name);
  for (const name of ["intelligence_sources", "intelligence_articles", "intelligence_runs", "intelligence_reports"]) assert.ok(names.includes(name));
  db.close();
});

test("enforces unique source and article URLs", () => {
  const db = createDb();
  db.prepare("INSERT INTO intelligence_sources VALUES (?,?,?,?,?)").run("s1","Source","https://example.com","tech","2026-12-25");
  assert.throws(() => db.prepare("INSERT INTO intelligence_sources VALUES (?,?,?,?,?)").run("s2","Duplicate","https://example.com","tech","2026-12-25"), /UNIQUE/);
  db.prepare("INSERT INTO intelligence_articles (id,source_id,title,url,collected_at,category,classification,created_at) VALUES (?,?,?,?,?,?,?,?)").run("a1","s1","A","https://example.com/a","2026-12-25","tech","fact","2026-12-25");
  assert.throws(() => db.prepare("INSERT INTO intelligence_articles (id,source_id,title,url,collected_at,category,classification,created_at) VALUES (?,?,?,?,?,?,?,?)").run("a2","s1","B","https://example.com/a","2026-12-25","tech","fact","2026-12-25"), /UNIQUE/);
  db.close();
});

test("enforces foreign keys, classification and confidence constraints", () => {
  const db = createDb();
  const insert = db.prepare("INSERT INTO intelligence_articles (id,source_id,title,url,collected_at,category,classification,confidence,created_at) VALUES (?,?,?,?,?,?,?,?,?)");
  assert.throws(() => insert.run("a1","missing","A","https://example.com/a","2026-12-25","tech","fact",0.5,"2026-12-25"), /FOREIGN KEY/);
  db.prepare("INSERT INTO intelligence_sources VALUES (?,?,?,?,?)").run("s1","Source","https://example.com","tech","2026-12-25");
  assert.throws(() => insert.run("a2","s1","A","https://example.com/a","2026-12-25","tech","invalid",0.5,"2026-12-25"), /CHECK/);
  assert.throws(() => insert.run("a3","s1","A","https://example.com/b","2026-12-25","tech","fact",1.1,"2026-12-25"), /CHECK/);
  db.close();
});
