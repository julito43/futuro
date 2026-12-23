# Futuro 8 — pruebas automatizadas de validación de URLs

**Fecha:** 2026-12-23

## Objetivo
Convertir la validación de URLs en código aislado y comprobable, y ejecutar pruebas automáticas en CI.

## Contexto verificado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-7.md`. Se verificó el HEAD de `main`: `91d1bd81c797730c62af627a242204d9524916d1`. El repositorio continúa público y no existe `package-lock.json` en la raíz. La ejecución CI #45 del commit anterior terminó SUCCESS; validó typecheck y build, no pruebas unitarias.

## Trabajo realizado
- Extraje `safeHttpUrl` a `lib/safe-url.mjs` y agregué `lib/safe-url.d.ts` para conservar el tipado TypeScript.
- `lib/database.ts` importa ahora esa función compartida.
- Añadí pruebas con el runner nativo `node:test` para URLs HTTP/HTTPS válidas, normalización, entradas vacías/malformadas, protocolos no permitidos, credenciales embebidas y hosts locales.
- Añadí el script `npm test`.
- Incorporé `npm test` como paso obligatorio del workflow CI antes del build.

## Archivos modificados o creados
- `lib/database.ts`
- `lib/safe-url.mjs`
- `lib/safe-url.d.ts`
- `tests/safe-url.test.mjs`
- `package.json`
- `.github/workflows/ci.yml`
- `docs/FUTURO-8.md`
- `docs/CURRENT-STATE.md`
- `README.md`

## Pruebas y resultados
- No se ejecutaron pruebas localmente: este entorno de conexión a GitHub permite editar y consultar el repositorio, pero no ejecutar `npm test` dentro del checkout del proyecto.
- GitHub Actions CI #51 fue creada para el commit `05f88eacc1bd0148c06cce0a965ab4f218d155cc`; al verificarla figuraba `queued`. Resultado final pendiente: https://github.com/julito43/futuro/actions/runs/51318400887.
- Por lo tanto, no se declara aún que las nuevas pruebas pasaron.

## Límites y riesgos
- La suite cubre validación de URL, no persistencia SQLite, deduplicación, claves foráneas ni endpoints.
- La validación de hostname local no es una mitigación SSRF completa; no se habilitó fetch externo.
- `isLocalRequest` sigue sin equivaler a autenticación.
- El repositorio es público. No agregar secretos ni datos privados.
- El proyecto no tiene `package-lock.json`; CI usa `npm install`, no instalación reproducible con `npm ci`.

## Próximos pasos
1. Revisar el resultado de CI #51 y corregir cualquier fallo real.
2. Añadir pruebas de integración para SQLite en un directorio temporal, aislamiento entre tests y limpieza segura.
3. Añadir protección contra direcciones IP privadas/reservadas y redirecciones antes de desarrollar ingesta HTTP.
4. Implementar autenticación real antes de cualquier acceso remoto.
5. Evaluar generar y versionar un lockfile con una instalación reproducible, verificando compatibilidad.

## Costos y seguridad
No se agregaron dependencias externas, no se usaron credenciales, no se habilitaron APIs, no se contrataron servicios ni se generaron gastos. No se hicieron cambios destructivos.

## Commits de código
- Extracción del validador: `abe85157194bd42b0ca7ab3bad87fb8476b19ac8`
- Script de pruebas: `d6506ccb22267d3f26e6e7f480f04513bdb7019c`
- CI con pruebas: `05f88eacc1bd0148c06cce0a965ab4f218d155cc`

El commit final de documentación se consignará en `CURRENT-STATE.md` al cerrar esta bitácora.
