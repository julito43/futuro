import { NextRequest, NextResponse } from "next/server";
import { isLocalRequest } from "@/lib/local-only";
import { createIntelligenceSource, listIntelligenceSources } from "@/lib/database";
import { isJsonObject } from "@/lib/json-object.mjs";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!isLocalRequest(request)) return NextResponse.json({ error: "Esta API solo acepta conexiones locales." }, { status: 403 });
  try { return NextResponse.json({ sources: listIntelligenceSources() }); }
  catch { return NextResponse.json({ error: "No se pudieron leer las fuentes." }, { status: 500 }); }
}

export async function POST(request: NextRequest) {
  if (!isLocalRequest(request)) return NextResponse.json({ error: "Esta API solo acepta conexiones locales." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!isJsonObject(body)) return NextResponse.json({ error: "Cuerpo JSON no válido." }, { status: 400 });
    const source = createIntelligenceSource(body as { name: unknown; url: unknown; category: unknown });
    return NextResponse.json({ source }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "No se pudo crear la fuente." }, { status: 400 });
  }
}
