# Futuro 11 — pruebas de operaciones de persistencia SQLite

**Fecha:** 2026-12-26

## Objetivo
Completar el paso siguiente de Futuro 10: probar las operaciones reales de alta y listado de fuentes y artículos con SQLite aislado, sin tocar la base persistente de la aplicación.

## Contexto y verificación inicial
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-10.md`. Se verificó que `main` apuntaba a `e8eb35a272c27b7d7d2af69ed9fec2a6309e6a11`, y que el repositorio `julito43/futuro` sigue siendo público y esta conexión tiene permiso push.

Se revisaron las ejecuciones:
- CI #69 para `e8eb35a`: SUCCESS.
- CI #68 para `e3eba44`: SUCCESS.
- CI #67 para `9287593`: SUCCESS; incluye la corrección del inicializador y la suite de esquema.
- CI #66 para `d28d4c5`: FAILURE en Unit tests; fue un commit intermedio previo a la corrección de sintaxis registrada en #67.
- CI #65 para `8dab1c8`: FAILURE en Build; fue un commit intermedio posterior corregido antes del commit #67.
- CI #64 para `9429e69`: SUCCESS.

Los resultados finales #67–#69 confirman que la rama corregida y documentada pasó el workflow anterior a los cambios de esta sesión.

## Cambios realizados
- Se creó `lib/intelligence-store.mjs` con operaciones de creación y listado de fuentes y artículos, validaciones de entrada, normalización URL, manejo de duplicados y errores de clave foránea.
- Se creó `lib/intelligence-store.d.mts` con los contratos TypeScript.
- Se refactorizó `lib/database.ts` para delegar las operaciones de inteligencia al nuevo módulo, manteniendo la base de datos de producción detrás de `openDatabase()`.
- Se creó `tests/intelligence-store.test.mjs` con cinco pruebas usando bases SQLite `:memory:` aisladas.

## Cobertura añadida
1. Alta y listado de fuentes con URL normalizada.
2. Duplicados de fuente y campos inválidos.
3. Alta y listado de artículos con metadatos y referencia a fuente.
4. URL de artículo duplicada y referencia a fuente inexistente.
5. Clasificación, confianza y límites del listado.

Las pruebas utilizan el mismo módulo de operaciones que ahora invoca `lib/database.ts`; no abren ni modifican `.local/elfuturo.sqlite3`.

## Archivos
- `lib/intelligence-store.mjs` — nuevo.
- `lib/intelligence-store.d.mts` — nuevo.
- `tests/intelligence-store.test.mjs` — nuevo.
- `lib/database.ts` — refactorizado.
- `docs/FUTURO-11.md` — nueva bitácora.
- `docs/CURRENT-STATE.md` — actualizado.

## Pruebas y resultados
- No se ejecutó `npm test`, `npm run typecheck` ni `npm run build` localmente en esta sesión.
- CI #70 para `3d50992`: in_progress al momento de registrar la bitácora.
- CI #71 para `17ca386`: queued.
- CI #72 para `d3272d4`: queued.
- CI #73 para `e3b8a88`: queued.
- Por tanto, la nueva suite de operaciones CRUD está implementada pero aún no verificada por CI. No afirmar que pasó hasta consultar los runs.

## Riesgos y límites
- No se implementó autenticación; `isLocalRequest` solo filtra por Host y no autentica.
- No se realiza fetch de URLs ni ingesta externa; la validación actual no es defensa SSRF completa.
- Repositorio público: no agregar secretos, tokens ni datos privados.
- Las pruebas nuevas usan SQLite en memoria y no verifican todavía handlers HTTP.

## Próximos pasos
1. Consultar CI #70–#73; si hay fallos, revisar los pasos y logs y corregirlos.
2. Agregar pruebas de handlers HTTP para status 403, 400, 201 y límites de consulta, manteniendo el filtro local.
3. Implementar autenticación real antes de habilitar acceso remoto.
4. Diseñar defensa SSRF completa antes de cualquier recopilación HTTP externa.

## Seguridad y costos
No se usaron credenciales, no se habilitaron APIs externas, no se contrataron servicios, no se generaron gastos y no se realizaron cambios destructivos.

## Commits de implementación
- Store extraído: `3d509920cc296ef86424128bb5d3f5767b94f245`
- Declaración TypeScript: `17ca386d1556219fcae6cf5fa6ac1f72b6fd9b0c`
- Pruebas de operaciones: `d3272d4d67820cb92bc8444f243fa61ff0bb4de8`
- Integración con database.ts: `e3b8a8820be1aa45773e6b4be5469bc00396dd09`
