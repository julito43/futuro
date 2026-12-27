import type { NextRequest } from "next/server";
import { isLoopbackHostHeader } from "./local-host.mjs";

// Host allowlisting is a local-development boundary, not user authentication.
// Do not trust X-Forwarded-Host here: clients can supply it directly.
export function isLocalRequest(request: NextRequest): boolean {
  return isLoopbackHostHeader(request.headers.get("host"));
}
