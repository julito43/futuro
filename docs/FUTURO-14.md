# Futuro 14 — validación estricta del límite HTTP de artículos

**Fecha:** 2026-12-29

## Contexto recuperado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-13.md`. Se verificó que el repositorio `julito43/futuro` es público y que el HEAD previo era `7904fb03ecabc4076ec13334d853f7de3cc023cf`.

## Auditoría
La CI #82–#87 terminó SUCCESS. Las ejecuciones #78–#81 permanecen como fallos históricos previos a la corrección; no se reescribió el historial. El último commit previo era `7904fb0`. La autenticación real, pruebas HTTP completas y mitigación SSRF siguen pendientes.

## Objetivo y decisión
Se priorizó cerrar una entrada HTTP ambigua en `GET /api/intelligence/articles`: el handler convertía cualquier texto con `Number()`, por lo que aceptaba notaciones no deseadas y delegaba la validación al almacenamiento. Se extrajo un parser estricto y acotado, sin alterar el contrato normal del endpoint.

## Cambios
- `lib/query-limit.mjs`: acepta únicamente dígitos decimales; ausencia de parámetro usa 50; rango permitido 1–200.
- `lib/query-limit.d.mts`: declaración TypeScript.
- `tests/query-limit.test.mjs`: pruebas de default, límites y entradas inválidas.
- `app/api/intelligence/articles/route.ts`: usa el parser y rechaza arrays como cuerpo JSON, además de valores nulos/primitivos.

## Commits
- Parser: `33173e54e775c26987a7226e903eda58e923c9f1`
- Tipos: `6dbb5307b1b0959ce0c2c82459834566df3b346d`
- Pruebas: `0eb77a729303f39c07b20c60c7ac4cfd9171c8c2`
- Handler HTTP: `59a04add5b5e914e438c055d11ed21a6362cb312`

## Pruebas y resultados
Se añadieron pruebas con `node:test`, pero no se ejecutaron localmente en este entorno. Los commits dispararon GitHub Actions; al cierre, su resultado todavía debe verificarse. No afirmar que la suite nueva pasó hasta consultar CI.

## Seguridad y límites
No se abrió acceso remoto, no se implementó autenticación, no se realizó fetch externo, no se añadieron dependencias ni secretos. El parser de límite no sustituye autenticación ni protección SSRF.

## Próximos pasos
1. Confirmar CI de los commits Futuro 14.
2. Incorporar pruebas HTTP de handlers para 403/400/201 y JSON inválido.
3. Investigar las dos vulnerabilidades de dependencias sin ejecutar actualizaciones forzadas.
4. Diseñar autenticación real antes de cualquier exposición remota.
5. Implementar mitigación SSRF completa antes de conectar recopiladores.

## Cierre
La bitácora se creó después de los commits de código. El estado vigente debe apuntar al commit documental final y registrar las ejecuciones verificadas posteriormente.
