# Elfuturo — estado actual

**Última sesión registrada:** Futuro 9  
**Última actualización:** 2026-12-24  
**Último commit de código:** `7441f5ee49389a4abc0b6cc472f893566504138b`  
**Última bitácora:** [FUTURO-9.md](./FUTURO-9.md)  
**Commits documentales de Futuro 9:** bitácora `df109bac6415b83ba4dc035e02575b16b9e903f1`; README `0821a8fe13b11942618de8bd845a5325a86c8d7c`; estado `436882125589d19a200cdc7e79ef663812db6f4d`.

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones para crear/listar fuentes y crear/listar artículos.
- Endpoints GET/POST para fuentes y artículos; el control `isLocalRequest` comprueba el encabezado Host local, pero no autentica usuarios.
- Validador `safeHttpUrl` acepta HTTP/HTTPS y rechaza credenciales embebidas y nombres de host locales conocidos. No es protección SSRF completa.
- Suite `node:test` con cinco grupos de pruebas de validación URL; `npm test` forma parte del workflow CI.
- CI #58 para el commit `241884ce2130cf362c65035fc6051c48a348f99e` terminó SUCCESS el 2026-12-23. Los pasos Install dependencies, Type check, Unit tests y Build terminaron correctamente: https://github.com/julito43/futuro/actions/runs/51318556891.
- Repositorio público. No versionar secretos ni datos privados.
- Referencia fundacional: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).

## Pendiente
- Pruebas de integración SQLite para unicidad, claves foráneas, clasificación, confianza y límites.
- Pruebas de integración de endpoints.
- Autenticación real y revisión de configuración antes de cualquier despliegue remoto.
- Mitigaciones SSRF completas antes de implementar fetch externo: resolución DNS, rangos IP privados/reservados, redirecciones y validación en cada salto.
- Ingesta automática, adaptadores de IA, scheduler de 30 minutos, alertas y oficina virtual 3D conectada a actividad real.
- Revisar secretos/configuración de cuenta mediante la interfaz de GitHub; los valores de secretos no son accesibles mediante las herramientas de lectura utilizadas.
- Apertura automática de chats y transferencia de historial privado: no soportadas por el protocolo actual.

## Próximo paso recomendado
Extraer el esquema SQLite a un módulo reutilizable y escribir pruebas de integración con una base temporal aislada usando la dependencia existente `better-sqlite3`. Ejecutar esas pruebas en CI. No exponer APIs fuera del entorno local hasta implementar autenticación real.

## Continuidad
Al iniciar una sesión, leer este archivo, [el protocolo](./continuity-protocol.md), [la referencia fundacional](./futuro1-reference.md) y la última bitácora. Verificar siempre el HEAD y el estado real; no asumir que las descripciones anteriores siguen vigentes.
