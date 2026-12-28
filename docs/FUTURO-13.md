# Futuro 13 — corrección de puertos en Host loopback

**Fecha:** 2026-12-28

## Objetivo
Auditar la CI posterior a Futuro 12, identificar el fallo real y corregirlo sin ampliar el acceso de las APIs.

## Continuidad y estado inicial
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-12.md`. El HEAD inicial era `9efceb14c817bcf6f31d085da48060bc7a92b8b1`. El repositorio sigue público.

## Auditoría de CI
Los runs #76 y #77 finalizaron SUCCESS. Los runs #78, #79, #80 y #81 finalizaron FAILURE. Se descargaron los logs de los cuatro jobs fallidos: TypeScript pasó y el fallo ocurrió en `npm test`, en `tests/local-host.test.mjs`, porque `localhost:99999` se aceptaba como válido. La misma prueba indicó que el puerto debía rechazarse. Los otros 15 tests pasaron en esos jobs.

## Cambios
- `lib/local-host.mjs`: validación explícita de puertos opcionales; solo acepta valores decimales entre 1 y 65535, además de autoridades loopback ya permitidas.
- `tests/local-host.test.mjs`: añade cobertura para puerto máximo válido, puerto 0, puerto 65536, puerto 99999, puerto vacío e IPv6 con puerto fuera de rango.

No se cambió la política de loopback ni se añadió acceso remoto. El filtro sigue sin ser autenticación.

## Commits
- Parser: `a7e09f621e54da94542a24c392b1baf51deac94c`
- Pruebas: `5dcce484b5954295008570a3f2b53e35eeee1efc`

## Pruebas y resultado
No se ejecutaron pruebas locales en este entorno. La corrección quedó subida y disparó CI por push; su resultado aún no está confirmado al cerrar esta bitácora. La evidencia previa del fallo está en los runs #78–#81.

## Riesgos y bloqueos
- Los logs de instalación reportaron 2 vulnerabilidades de dependencias (1 moderate, 1 high); no se ejecutó `npm audit fix --force` ni se actualizaron dependencias sin revisar el impacto.
- No se implementó autenticación, pruebas HTTP de handlers ni mitigación SSRF completa.
- No se usaron credenciales ni servicios externos; no hubo gastos.

## Próximos pasos
1. Confirmar CI de los commits de corrección.
2. Añadir pruebas de handlers HTTP con Next compatible (403/400/201 y límites).
3. Implementar autenticación real antes de acceso remoto.
4. Completar mitigación SSRF antes de cualquier descarga externa.

## Commit de cierre
- Bitácora: `32cac122f9e31722f61faea8047f8c5c6b3af502`
- Estado: `8e9435f5617bd7dd6d062c3efe0048a0fe1e958f`

CI de cierre: run #82 (parser) y #83 (tests) estaban `in_progress`; run #84 (bitácora) estaba `queued` al verificar. No se declara éxito hasta su finalización.
