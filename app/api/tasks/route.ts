import { NextRequest, NextResponse } from "next/server";
import { createTask, listTasks } from "@/lib/database";

export const runtime = "nodejs";

export async function GET() {
  try {
    return NextResponse.json({ tasks: listTasks(), storage: "local-sqlite" });
  } catch {
    return NextResponse.json({ error: "No se pudo leer la base local." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body || typeof body.title !== "string") {
      return NextResponse.json({ error: "El campo title es obligatorio." }, { status: 400 });
    }
    const task = createTask({
      title: body.title,
      description: typeof body.description === "string" ? body.description : "",
      assignee: body.assignee,
      priority: body.priority
    });
    return NextResponse.json({ task }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo crear la tarea.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
