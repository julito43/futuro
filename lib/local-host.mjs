export function isLoopbackHostHeader(value) {
  if (typeof value !== "string" || value.length === 0 || value.length > 255) return false;
  const host = value.trim().toLowerCase();
  if (!host || /[\s/@\\\\]/.test(host)) return false;

  if (host.startsWith("[")) {
    const match = host.match(/^\[([0-9a-f:.]+)\](?::\d{1,5})?$/i);
    return match?.[1] === "::1";
  }

  const match = host.match(/^([^:]+)(?::\d{1,5})?$/);
  if (!match) return false;
  return match[1] === "localhost" || match[1] === "127.0.0.1";
}
