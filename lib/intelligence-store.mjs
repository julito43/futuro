import { randomUUID } from "node:crypto";
import { safeHttpUrl } from "./safe-url.mjs";

function requiredText(value, field, max) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > max) {
    throw new Error(`El campo ${field} debe tener entre 1 y ${max} caracteres.`);
  }
  return value.trim();
}

export function listIntelligenceSources(db) {
  return db.prepare("SELECT id,name,url,category,created_at AS createdAt FROM intelligence_sources ORDER BY created_at DESC").all();
}

export function createIntelligenceSource(db, input) {
  const source = {
    id: randomUUID(),
    name: requiredText(input.name, "name", 160),
    url: safeHttpUrl(input.url, "url"),
    category: requiredText(input.category, "category", 80),
    createdAt: new Date().toISOString()
  };
  try {
    db.prepare("INSERT INTO intelligence_sources (id,name,url,category,created_at) VALUES (@id,@name,@url,@category,@createdAt)").run(source);
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE")) throw new Error("Ya existe una fuente registrada con esa URL.");
    throw error;
  }
  return source;
}

export function createIntelligenceArticle(db, input) {
  const sourceId = requiredText(input.sourceId, "sourceId", 64);
  const title = requiredText(input.title, "title", 300);
  const url = safeHttpUrl(input.url, "url");
  const category = requiredText(input.category, "category", 80);
  const classification = input.classification ?? "unclassified";
  if (!["fact", "estimate", "opinion", "unclassified"].includes(String(classification))) throw new Error("Clasificación no válida.");
  const confidence = input.confidence == null ? null : input.confidence;
  if (confidence !== null && (typeof confidence !== "number" || !Number.isFinite(confidence) || confidence < 0 || confidence > 1)) throw new Error("La confianza debe ser un número entre 0 y 1.");
  const publishedAt = input.publishedAt == null || input.publishedAt === "" ? null : requiredText(input.publishedAt, "publishedAt", 40);
  const article = {
    id: randomUUID(), sourceId,
    externalId: input.externalId == null ? null : requiredText(input.externalId, "externalId", 200),
    title, url, publishedAt, collectedAt: new Date().toISOString(), category,
    summary: typeof input.summary === "string" ? input.summary.slice(0, 5000) : "",
    classification, confidence: confidence ?? null,
    confidenceNote: typeof input.confidenceNote === "string" ? input.confidenceNote.slice(0, 1000) : "",
    createdAt: new Date().toISOString()
  };
  try {
    db.prepare(`INSERT INTO intelligence_articles
      (id,source_id,external_id,title,url,published_at,collected_at,category,summary,classification,confidence,confidence_note,created_at)
      VALUES (@id,@sourceId,@externalId,@title,@url,@publishedAt,@collectedAt,@category,@summary,@classification,@confidence,@confidenceNote,@createdAt)`).run(article);
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE")) throw new Error("Ya existe un artículo registrado con esa URL.");
    if (error instanceof Error && error.message.includes("FOREIGN KEY")) throw new Error("La fuente indicada no existe.");
    throw error;
  }
  return { ...article, classification: /** @type {"fact"|"estimate"|"opinion"|"unclassified"} */ (classification) };
}

export function listIntelligenceArticles(db, limit = 50) {
  if (!Number.isInteger(limit) || limit < 1 || limit > 200) throw new Error("El límite debe estar entre 1 y 200.");
  return db.prepare(`SELECT id,source_id AS sourceId,external_id AS externalId,title,url,published_at AS publishedAt,
    collected_at AS collectedAt,category,summary,classification,confidence,confidence_note AS confidenceNote,created_at AS createdAt
    FROM intelligence_articles ORDER BY collected_at DESC LIMIT ?`).all(limit);
}
