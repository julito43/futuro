# Futuro 4 — operaciones locales para fuentes y artículos

**Fecha:** 2026-12-19

## Objetivo
Convertir el esquema de inteligencia incorporado en Futuro 3 en operaciones de dominio utilizables, manteniendo el acceso local y sin conectar proveedores externos.

## Contexto y verificación inicial
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-3.md`. Se verificó el historial reciente de GitHub: el HEAD inicial era `51f62a4fc0ac539d1cf46722355693773e3166e4`. El CI de ese commit figuraba completado con conclusión **success** (run 30). Se inspeccionaron `lib/database.ts`, `package.json`, `app/api/tasks/route.ts` y `README.md`.

## Trabajo realizado
- Se agregaron tipos y operaciones para listar y crear fuentes de inteligencia.
- Se agregaron operaciones para crear y listar artículos, con validación de campos, URL HTTP/HTTPS, clasificación y confianza entre 0 y 1.
- Se aplica deduplicación por URL mediante las restricciones UNIQUE ya existentes y se traducen errores comunes a mensajes comprensibles.
- Se añadieron endpoints GET/POST para fuentes y artículos.
- Los endpoints usan el mismo control `isLocalRequest` que la API de tareas y runtime Node.js.

## Archivos modificados
- `lib/database.ts`
- `app/api/intelligence/sources/route.ts` (nuevo)
- `app/api/intelligence/articles/route.ts` (nuevo)

## Pruebas y resultados
- Verificación remota del contenido y SHA de cada archivo mediante GitHub.
- El CI del HEAD inicial `51f62a4` terminó correctamente.
- No se ejecutaron localmente pruebas de integración SQLite, typecheck ni build para estos cambios.
- La consulta de ejecuciones del commit de la ruta de fuentes no devolvió runs en ese momento; por tanto, no se afirma que el CI de esta sesión haya pasado.

## Riesgos y limitaciones
- No se añadió autenticación de usuario; los endpoints permanecen restringidos por `isLocalRequest`. Esa comprobación debe revisarse antes de cualquier despliegue público.
- No hay ingesta automática, scheduler ni conexión a APIs de IA.
- La deduplicación implementada es por URL exacta normalizada por el parser URL; no es deduplicación semántica.
- La fecha de publicación se valida como texto acotado, no se interpreta ni normaliza como fecha ISO.
- Las operaciones CRUD de actualización y eliminación no se implementaron.

## Próximos pasos
1. Agregar pruebas automatizadas para validaciones, deduplicación, claves foráneas y persistencia SQLite.
2. Revisar formalmente el alcance de `isLocalRequest` y añadir autenticación antes de despliegue remoto.
3. Añadir filtros/paginación y operaciones de lectura por identificador.
4. Diseñar la ingesta externa solo después de tener pruebas y controles de cuota/costo.

## Commit de cierre
Se registra en `docs/CURRENT-STATE.md` al cerrar esta sesión.
