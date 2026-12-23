export function safeHttpUrl(value, field = "url") {
  if (typeof value !== "string" || !value.trim() || value.trim().length > 2048) {
    throw new Error(`El campo ${field} debe tener entre 1 y 2048 caracteres.`);
  }
  const raw = value.trim();
  let parsed;
  try { parsed = new URL(raw); } catch { throw new Error(`El campo ${field} debe ser una URL válida.`); }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`El campo ${field} debe usar HTTP o HTTPS.`);
  }
  if (parsed.username || parsed.password) throw new Error(`El campo ${field} no puede incluir credenciales.`);
  const hostname = parsed.hostname.toLowerCase().replace(/\\.$/, "");
  if (hostname === "localhost" || hostname.endsWith(".localhost") || hostname.endsWith(".local")) {
    throw new Error(`El campo ${field} no puede apuntar a un nombre de host local.`);
  }
  return parsed.toString();
}
