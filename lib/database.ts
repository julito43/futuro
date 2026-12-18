import "server-only";
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type TaskStatus = "pending" | "in_progress" | "done" | "blocked";
export type TeamRole = "Roberto" | "Nicolas" | "Brea" | "Nancy" | "Hugo" | "Naza" | "Sol" | "Gonza" | "Julito";
export type Task = {
  id: string; title: string; description: string; assignee: TeamRole;
  status: TaskStatus; priority: "low" | "normal" | "high";
  createdAt: string; updatedAt: string;
};

type DbGlobal = typeof globalThis & { elfuturoDb?: Database.Database };
const globalDb = globalThis as DbGlobal;

function openDatabase() {
  if (globalDb.elfuturoDb) return globalDb.elfuturoDb;
  const dataDir = path.resolve(process.env.ELFUTURO_DATA_DIR || path.join(process.cwd(), ".local"));
  mkdirSync(dataDir, { recursive: true });
  const db = new Database(path.join(dataDir, "elfuturo.sqlite3"));
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      assignee TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      priority TEXT NOT NULL DEFAULT 'normal',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS tasks_status_idx ON tasks(status);
    CREATE INDEX IF NOT EXISTS tasks_assignee_idx ON tasks(assignee);
    CREATE TABLE IF NOT EXISTS intelligence_sources (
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
  globalDb.elfuturoDb = db;
  return db;
}

const allowedRoles: TeamRole[] = ["Roberto", "Nicolas", "Brea", "Nancy", "Hugo", "Naza", "Sol", "Gonza", "Julito"];
const allowedStatuses: TaskStatus[] = ["pending", "in_progress", "done", "blocked"];

function mapTask(row: Record<string, unknown>): Task {
  return {
    id: String(row.id), title: String(row.title), description: String(row.description),
    assignee: row.assignee as TeamRole, status: row.status as TaskStatus,
    priority: row.priority as Task["priority"], createdAt: String(row.created_at), updatedAt: String(row.updated_at)
  };
}

export function listTasks(): Task[] {
  return openDatabase().prepare("SELECT * FROM tasks ORDER BY CASE priority WHEN 'high' THEN 0 WHEN 'normal' THEN 1 ELSE 2 END, created_at DESC").all().map((row) => mapTask(row as Record<string, unknown>));
}

export function createTask(input: { title: string; description?: string; assignee?: TeamRole; priority?: Task["priority"] }): Task {
  const title = input.title.trim();
  if (!title || title.length > 180) throw new Error("El título debe tener entre 1 y 180 caracteres.");
  const assignee = input.assignee || "Roberto";
  if (!allowedRoles.includes(assignee)) throw new Error("Responsable no válido.");
  const priority = input.priority || "normal";
  if (!["low", "normal", "high"].includes(priority)) throw new Error("Prioridad no válida.");
  const now = new Date().toISOString();
  const task: Task = { id: randomUUID(), title, description: (input.description || "").slice(0, 4000), assignee, status: "pending", priority, createdAt: now, updatedAt: now };
  openDatabase().prepare("INSERT INTO tasks (id,title,description,assignee,status,priority,created_at,updated_at) VALUES (@id,@title,@description,@assignee,@status,@priority,@createdAt,@updatedAt)").run(task);
  return task;
}

export function updateTask(id: string, status: TaskStatus): Task | null {
  if (!allowedStatuses.includes(status)) throw new Error("Estado no válido.");
  const db = openDatabase();
  const result = db.prepare("UPDATE tasks SET status = ?, updated_at = ? WHERE id = ?").run(status, new Date().toISOString(), id);
  if (!result.changes) return null;
  const row = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id) as Record<string, unknown>;
  return mapTask(row);
}
