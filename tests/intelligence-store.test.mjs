import test from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import { initializeIntelligenceSchema } from "../lib/intelligence-schema.mjs";
import {
  createIntelligenceArticle, createIntelligenceSource,
  listIntelligenceArticles, listIntelligenceSources
} from "../lib/intelligence-store.mjs";

function createDb() {
  const db = new Database(":memory:");
  db.pragma("foreign_keys = ON");
  initializeIntelligenceSchema(db);
  return db;
}
const sourceInput = { name: "Banco Central", url: "https://example.com/feed", category: "economy" };
const articleInput = (sourceId, overrides = {}) => ({
  sourceId, title: "Inflation update", url: "https://example.com/article-1",
  category: "economy", classification: "fact", confidence: 0.8, ...overrides
});

test("creates and lists sources with normalized URLs", () => {
  const db = createDb();
  const source = createIntelligenceSource(db, { ...sourceInput, url: "https://EXAMPLE.com/feed" });
  assert.equal(source.url, "https://example.com/feed");
  assert.deepEqual(listIntelligenceSources(db).map(item => item.id), [source.id]);
  db.close();
});

test("rejects duplicate source URLs and invalid source fields", () => {
  const db = createDb();
  createIntelligenceSource(db, sourceInput);
  assert.throws(() => createIntelligenceSource(db, sourceInput), /Ya existe una fuente/);
  assert.throws(() => createIntelligenceSource(db, { ...sourceInput, name: " " }), /name/);
  db.close();
});

test("creates and lists articles with their source and classification metadata", () => {
  const db = createDb();
  const source = createIntelligenceSource(db, sourceInput);
  const article = createIntelligenceArticle(db, articleInput(source.id));
  const listed = listIntelligenceArticles(db);
  assert.equal(listed.length, 1);
  assert.equal(listed[0].sourceId, source.id);
  assert.equal(listed[0].classification, "fact");
  assert.equal(listed[0].confidence, 0.8);
  assert.equal(article.id, listed[0].id);
  db.close();
});

test("rejects duplicate article URLs and unknown source references", () => {
  const db = createDb();
  const source = createIntelligenceSource(db, sourceInput);
  createIntelligenceArticle(db, articleInput(source.id));
  assert.throws(() => createIntelligenceArticle(db, articleInput(source.id)), /Ya existe un artículo/);
  assert.throws(() => createIntelligenceArticle(db, articleInput("missing", { url: "https://example.com/other" })), /fuente indicada no existe/);
  db.close();
});

test("validates article classification, confidence and list limits", () => {
  const db = createDb();
  const source = createIntelligenceSource(db, sourceInput);
  assert.throws(() => createIntelligenceArticle(db, articleInput(source.id, { classification: "rumor" })), /Clasificación/);
  assert.throws(() => createIntelligenceArticle(db, articleInput(source.id, { confidence: 1.01 })), /confianza/);
  assert.throws(() => listIntelligenceArticles(db, 0), /límite/);
  assert.throws(() => listIntelligenceArticles(db, 201), /límite/);
  db.close();
});
