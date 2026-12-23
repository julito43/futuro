# Elfuturo — estado actual

**Última sesión registrada:** Futuro 8  
**Última actualización:** 2026-12-23  
**Último commit de código:** `7441f5ee49389a4abc0b6cc472f893566504138b`  
**Último commit de bitácora:** `05165bdacc6c4f089a7b26416b5b8099dbec2937`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones para crear/listar fuentes y crear/listar artículos.
- Endpoints GET/POST para fuentes y artículos; ambos restringidos mediante `isLocalRequest`, que comprueba el Host local. Esto no es autenticación de usuario.
- Validación de URLs de fuentes y artículos limitada a HTTP/HTTPS; rechaza credenciales embebidas y hosts `localhost`, subdominios `.localhost` y dominios `.local`.
- Esta validación no constituye protección SSRF completa: no se realizan fetches externos y cualquier futuro fetcher debe validar IPs resueltas, redirecciones y destinos en cada salto.
- CI #45 para el commit `91d1bd81c797730c62af627a242204d9524916d1` confirmó SUCCESS el 2026-12-22: instalación, typecheck y build.\n- Se extrajo `safeHttpUrl` a `lib/safe-url.mjs`, con declaración TypeScript, y se añadieron pruebas nativas `node:test` para entradas válidas, normalización, valores inválidos, protocolos, credenciales y hosts locales.\n- `npm test` quedó incorporado a CI; ejecución #51 para `05f88eacc1bd0148c06cce0a965ab4f218d155cc` estaba IN_PROGRESS al verificarlo. Luego se corrigió la normalización del hostname y se añadió la declaración ESM `safe-url.d.mts`; la CI correspondiente a estos commits queda pendiente. No declarar las pruebas exitosas hasta que termine.
- El repositorio figura como público; no versionar secretos ni información privada.
- Acuerdos: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).
- Última bitácora: [Futuro 8](./FUTURO-8.md).

## Pendiente
- Revisar CI #51 y corregir cualquier fallo.\n- Agregar pruebas de integración de persistencia SQLite, deduplicación, claves foráneas y endpoints; incorporarlas a CI.
- Autenticación real y revisión de configuración antes de cualquier despliegue remoto.
- Ingesta/verificación automática de fuentes con mitigaciones SSRF completas.
- CRUD completo, filtros y paginación.
- Adaptadores de IA, scheduler de 30 minutos y oficina virtual 3D conectada a actividad real.
- Revisar secretos/configuración de cuenta: los valores de secretos no son accesibles mediante las herramientas de lectura utilizadas.
- Apertura automática de chats y transferencia de historial privado: no soportada por el protocolo actual.

## Próximo paso recomendado
Revisar CI #51 y ampliar la suite con pruebas SQLite de integración. `npm test` ya está conectado al workflow, pero su primer resultado sigue pendiente. No exponer las APIs fuera del entorno local hasta incorporar autenticación apropiada.

## Continuidad
Al iniciar una sesión, leer este archivo, el protocolo, la referencia fundacional y la última bitácora. Verificar siempre el HEAD y el estado real del repositorio; no asumir que las descripciones anteriores siguen vigentes.
