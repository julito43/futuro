# Elfuturo — estado actual

**Última sesión registrada:** Futuro 11  
**Última actualización:** 2026-12-26  
**Último commit de código:** `e3b8a8820be1aa45773e6b4be5469bc00396dd09`  
**Última bitácora:** [FUTURO-11.md](./FUTURO-11.md)  
**Commit de bitácora:** `68cd1a049227a19a94c2ffc8092e4c7ea578fed5`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones de inteligencia para crear/listar fuentes y artículos, ahora separadas en `lib/intelligence-store.mjs`; `lib/database.ts` las invoca usando la base persistente de la aplicación.
- Declaración TypeScript del módulo de persistencia en `lib/intelligence-store.d.mts`.
- Pruebas `node:test` para URLs y restricciones del esquema SQLite.
- Nueva suite `tests/intelligence-store.test.mjs` con cinco casos de persistencia: alta/listado de fuentes, duplicados y campos inválidos, alta/listado de artículos, fuente inexistente, clasificación/confianza y límites.
- Las pruebas de operaciones usan SQLite `:memory:` y el mismo módulo que utiliza la aplicación; no modifican la base persistente.
- CI #67 para `9287593` terminó SUCCESS el 2026-12-25; corrige fallos intermedios observados en #65 y #66.
- CI #68 para `e3eba44` y #69 para `e8eb35a` terminaron SUCCESS.
- Los nuevos runs #70 (`3d50992`) estaba in_progress, #71 (`17ca386`), #72 (`d3272d4`) y #73 (`e3b8a88`) estaban queued al cerrar Futuro 11. La suite nueva no está todavía confirmada por CI.
- Repositorio público. No versionar secretos ni datos privados.
- Referencia fundacional: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).

## Pendiente
- Verificar CI #70–#73 y corregir cualquier fallo real.
- Pruebas de integración de handlers HTTP y respuestas 403/400/201.
- Autenticación real antes de cualquier acceso remoto; `isLocalRequest` basado en Host no autentica.
- Mitigaciones SSRF completas antes de fetch externo: resolución DNS, rangos IP privados/reservados, redirecciones y validación en cada salto.
- Ingesta automática, adaptadores de IA, scheduler de 30 minutos, alertas y oficina virtual 3D conectada a actividad real.
- Revisar secretos/configuración mediante la interfaz de GitHub; los valores de secretos no son accesibles mediante estas herramientas.
- Apertura automática de chats y transferencia de historial privado no están soportadas por el protocolo actual.

## Próximo paso recomendado
Consultar CI #70–#73 y corregir cualquier fallo. Si pasan, añadir pruebas de handlers HTTP con solicitudes locales y no locales, JSON inválido y validación de límites. No exponer APIs fuera del entorno local hasta implementar autenticación real.

## Continuidad
Al iniciar una sesión, leer este archivo, [el protocolo](./continuity-protocol.md), [la referencia fundacional](./futuro1-reference.md) y la última bitácora. Verificar siempre el HEAD y el estado real; no asumir que las descripciones anteriores siguen vigentes.
