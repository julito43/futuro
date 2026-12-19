import { NextRequest, NextResponse } from "next/server";
import { isLocalRequest } from "@/lib/local-only";
import { createIntelligenceArticle, listIntelligenceArticles } from "@/lib/database";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!isLocalRequest(request)) return NextResponse.json({ error: "Esta API solo acepta conexiones locales." }, { status: 403 });
  try {
    const rawLimit = request.nextUrl.searchParams.get("limit");
    const limit = rawLimit === null ? 50 : Number(rawLimit);
    return NextResponse.json({ articles: listIntelligenceArticles(limit) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "No se pudieron leer los artículos." }, { status: 400 });
  }
}

export async function POST(request: NextRequest) {
  if (!isLocalRequest(request)) return NextResponse.json({ error: "Esta API solo acepta conexiones locales." }, { status: 403 });
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Cuerpo JSON no válido." }, { status: 400 });
    const article = createIntelligenceArticle(body as Parameters<typeof createIntelligenceArticle>[0]);
    return NextResponse.json({ article }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "No se pudo crear el artículo." }, { status: 400 });
  }
}
