import { NextRequest, NextResponse } from "next/server";
import { isLocalRequest } from "@/lib/local-only";
import { updateTask, type TaskStatus } from "@/lib/database";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isLocalRequest(request)) return NextResponse.json({ error: "Esta API solo acepta conexiones locales." }, { status: 403 });
  try {
    const { id } = await context.params;
    const body = await request.json();
    if (typeof body.status !== "string") {
      return NextResponse.json({ error: "El campo status es obligatorio." }, { status: 400 });
    }
    const task = updateTask(id, body.status as TaskStatus);
    if (!task) return NextResponse.json({ error: "Tarea no encontrada." }, { status: 404 });
    return NextResponse.json({ task });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo actualizar la tarea.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
