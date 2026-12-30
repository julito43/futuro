# Futuro 15 — validación común de cuerpos JSON

**Fecha:** 2026-12-30

## Contexto recuperado
Se leyeron docs/CURRENT-STATE.md, docs/continuity-protocol.md, docs/futuro1-reference.md y docs/FUTURO-14.md. El HEAD previo era d1092f7c23b95bb7d19f9d2d04f8aca5bcd230d8. Se verificó que CI #88–#93 terminó SUCCESS.

## Objetivo
Cerrar una inconsistencia en POST /api/intelligence/sources: aceptaba arrays porque typeof [] es object. El endpoint de artículos ya rechazaba arrays, por lo que ambos endpoints no compartían el mismo contrato.

## Cambios
- lib/json-object.mjs: función pura isJsonObject que acepta objetos no nulos y rechaza arrays.
- lib/json-object.d.mts: declaración TypeScript.
- tests/json-object.test.mjs: pruebas de objetos válidos y rechazo de arrays, null y primitivos.
- app/api/intelligence/sources/route.ts: aplica el guard antes de crear fuentes.
- app/api/intelligence/articles/route.ts: reutiliza el mismo guard.

## Commits de código
- 0c9b192be09c478806cdfb0ba4d0819320a3a576 — módulo.
- 9ad2ac13fcbdfac35be4f19c40f9aaec5cd29fb1 — tipos.
- 164a031428d5c682eeb5fead0105b82b1052ea24 — pruebas.
- a31c0c4d5d92c8e8b426d937a37527acb524ad32 — guard en fuentes.
- 67cf7e1b5170feb143d278f01f2eed9959b6a102 — reutilización en artículos.

## Pruebas y CI
Se agregaron dos pruebas con node:test. No se ejecutaron localmente en este entorno. CI #94 estaba en ejecución y #95–#97 en cola al redactar esta bitácora. No se afirma que las nuevas pruebas hayan pasado. CI #93 de Futuro 14 sí terminó SUCCESS.

## Seguridad y límites
No se habilitó acceso remoto, no se implementó autenticación y no se realizó fetch externo. El guard solo valida la forma superior del JSON; la validación de campos sigue delegada a las funciones de persistencia. No se añadieron dependencias ni secretos.

## Próximos pasos
1. Confirmar CI #94–#98 y corregir cualquier fallo.
2. Añadir pruebas de integración HTTP reales para 403/400/201, JSON malformado y payloads inválidos.
3. Revisar alertas de dependencias con detalle antes de actualizar.
4. Implementar autenticación real y revisar confianza en proxy/Host antes de acceso remoto.
5. Diseñar ingesta con protección SSRF antes de conectar fuentes externas.

## Cierre
Los cambios de código están guardados en main. La bitácora y el estado actual se registran en commits separados; el resultado CI de este cierre documental también queda pendiente de verificación.
