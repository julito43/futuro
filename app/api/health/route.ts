import { NextResponse } from "next/server";
import { mkdirSync, existsSync } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

export async function GET() {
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
