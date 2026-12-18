import type { NextRequest } from "next/server";

// The local API intentionally refuses requests addressed to LAN/public hosts.
export function isLocalRequest(request: NextRequest): boolean {
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0].replace(/^\[/, "").replace(/\]$/, "");
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}
