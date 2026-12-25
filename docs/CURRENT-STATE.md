# Elfuturo — estado actual

**Última sesión registrada:** Futuro 10  
**Última actualización:** 2026-12-25  
**Último commit de código:** `9287593e2669a4a9e9e4e55feb7832ac23e24694`  
**Última bitácora:** [FUTURO-10.md](./FUTURO-10.md)  
**Commit de bitácora:** `e3eba44affaa0dc260a4a014d6dff8d8135c9ce3`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones para crear/listar fuentes y crear/listar artículos.
- Endpoints GET/POST para fuentes y artículos; isLocalRequest comprueba Host local, pero no autentica usuarios.
- Validador safeHttpUrl acepta HTTP/HTTPS y rechaza credenciales embebidas y hosts locales conocidos. No es protección SSRF completa.
- Suite node:test para URLs, incorporada al CI.
- Esquema de inteligencia extraído a lib/intelligence-schema.mjs con declaración .d.mts; lib/database.ts invoca el inicializador.
- Tres pruebas nuevas de SQLite en memoria cubren inicialización idempotente, unicidad de URLs, clave foránea, clasificación y confianza. Están incorporadas a npm test vía node --test.
- CI #62 para 41c8ae3 terminó SUCCESS el 2026-12-25; Install dependencies, Type check, Unit tests y Build: https://github.com/julito43/futuro/actions/runs/51579613113.
- CI #66 para d28d4c5 estaba in_progress y CI #67 para 9287593 estaba queued al cerrar Futuro 10. No se confirma todavía la suite nueva.
- Repositorio público. No versionar secretos ni datos privados.
- Referencia fundacional: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).

## Pendiente
- Verificar CI #66 y #67 y corregir cualquier fallo real.
- Pruebas de integración de funciones de persistencia y endpoints HTTP.
- Autenticación real y revisión de configuración antes de cualquier despliegue remoto.
- Mitigaciones SSRF completas antes de fetch externo: resolución DNS, rangos IP privados/reservados, redirecciones y validación en cada salto.
- Ingesta automática, adaptadores de IA, scheduler de 30 minutos, alertas y oficina virtual 3D conectada a actividad real.
- Revisar secretos/configuración mediante la interfaz de GitHub; los valores de secretos no son accesibles mediante estas herramientas.
- Apertura automática de chats y transferencia de historial privado no están soportadas por el protocolo actual.

## Próximo paso recomendado
Consultar CI #66/#67. Si pasan, agregar pruebas de createIntelligenceSource, createIntelligenceArticle y listados usando base temporal aislada. Luego probar handlers HTTP. No exponer APIs fuera del entorno local hasta implementar autenticación real.

## Continuidad
Al iniciar una sesión, leer este archivo, [el protocolo](./continuity-protocol.md), [la referencia fundacional](./futuro1-reference.md) y la última bitácora. Verificar siempre el HEAD y el estado real; no asumir que las descripciones anteriores siguen vigentes.