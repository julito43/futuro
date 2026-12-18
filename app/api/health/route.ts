import { NextResponse, type NextRequest } from "next/server";
import { isLocalRequest } from "@/lib/local-only";
import { mkdirSync, existsSync } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!isLocalRequest(request)) return NextResponse.json({ error: "Esta API solo acepta conexiones locales." }, { status: 403 });
  const dataDir = path.resolve(process.env.ELFUTURO_DATA_DIR || path.join(process.cwd(), ".local"));
  try {
    mkdirSync(dataDir, { recursive: true });
    return NextResponse.json({
      app: "Elfuturo", status: "ok", mode: "local",
      privateStorage: true, storageDirectoryExists: existsSync(dataDir),
      timestamp: new Date().toISOString()
    });
  } catch {
    return NextResponse.json({ app: "Elfuturo", status: "storage_error" }, { status: 500 });
  }
}
