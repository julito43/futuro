# Futuro 12 — endurecimiento y pruebas del filtro de host local

**Fecha:** 2026-12-27

## Objetivo
Resolver el siguiente riesgo pequeño y comprobable en el límite local de las APIs: el parser anterior dividía el encabezado Host por `: ` y no interpretaba correctamente IPv6 loopback entre corchetes. Centralizar el análisis y cubrirlo con pruebas.

## Continuidad y verificación inicial
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-11.md`.
Se consultó el historial real de commits y los runs asociados a los commits de Futuro 11. Los seis runs consultados para `3d509920`, `17ca386d`, `d3272d4d`, `e3b8a882`, `68cd1a04` y `ce03a1c8` terminaron `completed/success`. Esto confirma que la suite CRUD pendiente al cierre de Futuro 11 pasó en CI.

## Cambios
- `lib/local-host.mjs`: parser estricto para autoridades loopback IPv4, localhost e IPv6 entre corchetes, con puerto opcional.
- `lib/local-host.d.mts`: declaración TypeScript.
- `tests/local-host.test.mjs`: casos positivos, IPv6 y entradas malformadas/no loopback.
- `lib/local-only.ts`: delega en el parser probado. No confía en `X-Forwarded-Host`.

## Pruebas
Se agregaron tres pruebas con `node:test`. No se ejecutaron localmente en esta sesión. Los commits de código dispararon CI, pero no se consultó aún su resultado final. Por lo tanto, la implementación está registrada, no declarada validada.

## Límite de seguridad
La comprobación de Host no autentica usuarios y no debe habilitar acceso remoto. Un proxy inverso mal configurado puede cambiar la semántica del Host. No se implementó autenticación ni protección SSRF. No se cambió el alcance de acceso deliberadamente.

## Commits
- Parser: `06443f7e7ca2b24ada3f63e56e379e895ecdb27d`
- Tipos: `b92905093facc9e97481132e918555cd333fed45`
- Pruebas: `6a27cad56dcf553da259d286be3878efe83ff930`
- Integración: `513b1408755bef67c74146edabb37c676e3f0c94`

## Próximos pasos
1. Consultar CI de los cuatro commits y corregir cualquier fallo.
2. Agregar pruebas HTTP de handlers (403, 400, 201 y límites) con entorno Next adecuado.
3. Diseñar autenticación real antes de exponer endpoints.
4. Completar mitigaciones SSRF antes de cualquier fetch externo.

No se usaron credenciales ni APIs externas, no hubo gastos y no se modificaron datos de la base persistente.
