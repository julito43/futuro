import type Database from "better-sqlite3";

export interface IntelligenceSource {
  id: string; name: string; url: string; category: string; createdAt: string;
}
export type IntelligenceClassification = "fact" | "estimate" | "opinion" | "unclassified";
export interface IntelligenceArticle {
  id: string; sourceId: string; externalId: string | null; title: string; url: string;
  publishedAt: string | null; collectedAt: string; category: string; summary: string;
  classification: IntelligenceClassification; confidence: number | null; confidenceNote: string; createdAt: string;
}
export interface SourceInput { name: unknown; url: unknown; category: unknown }
export interface ArticleInput {
  sourceId: unknown; title: unknown; url: unknown; category: unknown;
  publishedAt?: unknown; summary?: unknown; classification?: unknown; confidence?: unknown;
  confidenceNote?: unknown; externalId?: unknown;
}
export function listIntelligenceSources(db: Database.Database): IntelligenceSource[];
export function createIntelligenceSource(db: Database.Database, input: SourceInput): IntelligenceSource;
export function createIntelligenceArticle(db: Database.Database, input: ArticleInput): IntelligenceArticle;
export function listIntelligenceArticles(db: Database.Database, limit?: number): IntelligenceArticle[];
