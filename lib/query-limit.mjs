export function parseArticleLimit(raw, defaultValue = 50, maxValue = 200) {
  if (raw === null) return defaultValue;
  if (typeof raw !== "string" || !/^[0-9]+$/.test(raw)) {
    throw new Error("El límite debe ser un entero decimal.");
  }
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value < 1 || value > maxValue) {
    throw new Error(`El límite debe estar entre 1 y ${maxValue}.`);
  }
  return value;
}
