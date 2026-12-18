"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import styles from "./tasks.module.css";

type Task = { id: string; title: string; description: string; assignee: string; status: "pending" | "in_progress" | "done" | "blocked"; priority: "low" | "normal" | "high"; createdAt: string };
const members = ["Roberto", "Nicolas", "Brea", "Nancy", "Hugo", "Naza", "Sol", "Gonza", "Julito"];
const statusLabels = { pending: "Pendiente", in_progress: "En curso", done: "Completada", blocked: "Bloqueada" };

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("Roberto");
  const [priority, setPriority] = useState("normal");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    try {
      const response = await fetch("/api/tasks", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudieron cargar las tareas.");
      setTasks(data.tasks);
      setError("");
    } catch (err) { setError(err instanceof Error ? err.message : "Error de conexión local."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void loadTasks(); }, []);

  async function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    setSaving(true); setError("");
    try {
      const response = await fetch("/api/tasks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, description, assignee, priority }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo guardar la tarea.");
      setTasks(current => [data.task, ...current]); setTitle(""); setDescription(""); setPriority("normal");
    } catch (err) { setError(err instanceof Error ? err.message : "Error al guardar."); }
    finally { setSaving(false); }
  }

  async function changeStatus(task: Task, status: Task["status"]) {
    try {
      const response = await fetch(`/api/tasks/${task.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo actualizar.");
      setTasks(current => current.map(item => item.id === task.id ? data.task : item));
    } catch (err) { setError(err instanceof Error ? err.message : "Error al actualizar."); }
  }

  return <main className={styles.page}>
    <header className={styles.header}><Link href="/" className={styles.brand}>← <span>ELFUTURO</span></Link><span className={styles.local}><i /> BASE LOCAL PRIVADA</span></header>
    <section className={styles.content}>
      <p className={styles.eyebrow}>CENTRO DE OPERACIONES / ROBERTO</p>
      <h1>Gestión de tareas</h1>
      <p className={styles.lead}>Registrar, asignar y seguir el trabajo del equipo. Los datos se guardan en una base SQLite dentro de tu PC.</p>
      <div className={styles.grid}>
        <form className={styles.form} onSubmit={addTask}>
          <h2>Nueva tarea</h2>
          <label>Título<input value={title} onChange={e => setTitle(e.target.value)} maxLength={180} required placeholder="Ej. Analizar panorama de inflación" /></label>
          <label>Descripción<textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} placeholder="Contexto, objetivo y resultado esperado..." /></label>
          <div className={styles.two}><label>Responsable<select value={assignee} onChange={e => setAssignee(e.target.value)}>{members.map(member => <option key={member}>{member}</option>)}</select></label><label>Prioridad<select value={priority} onChange={e => setPriority(e.target.value)}><option value="low">Baja</option><option value="normal">Normal</option><option value="high">Alta</option></select></label></div>
          <button disabled={saving}>{saving ? "Guardando..." : "Crear tarea"}</button>
        </form>
        <section className={styles.board}><div className={styles.boardHead}><h2>Tablero de trabajo</h2><button className={styles.refresh} type="button" onClick={() => void loadTasks()}>Actualizar</button></div>
          {error && <p className={styles.error}>{error}</p>}
          {loading ? <p className={styles.empty}>Cargando tareas locales...</p> : tasks.length === 0 ? <p className={styles.empty}>Todavía no hay tareas. Creá la primera para iniciar el registro de operaciones.</p> : <div className={styles.list}>{tasks.map(task => <article className={styles.task} key={task.id}><div className={styles.taskTop}><span className={task.priority === "high" ? styles.high : styles.priority}>{task.priority === "high" ? "PRIORIDAD ALTA" : task.priority === "low" ? "PRIORIDAD BAJA" : "PRIORIDAD NORMAL"}</span><span className={styles.assignee}>{task.assignee}</span></div><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}<div className={styles.taskBottom}><time>{new Date(task.createdAt).toLocaleString("es-AR")}</time><select aria-label={`Estado de ${task.title}`} value={task.status} onChange={e => void changeStatus(task, e.target.value as Task["status"])}>{Object.entries(statusLabels).map(([value,label]) => <option value={value} key={value}>{label}</option>)}</select></div></article>)}</div>}
        </section>
      </div>
      <p className={styles.foot}>Esta primera versión gestiona tareas manuales. Roberto todavía no es un agente autónomo y no se ejecutan ciclos automáticos.</p>
    </section>
  </main>;
}
