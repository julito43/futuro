# Elfuturo — estado actual

**Última sesión registrada:** Futuro 7  
**Última actualización:** 2026-12-22  
**Último commit de código:** `fbed5786f2fffbf5f90d3315890beabba6e94c9b`  
**Último commit de bitácora:** `ea5e354fc4aced1cf57c6036641fdabfa7092979`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones para crear/listar fuentes y crear/listar artículos.
- Endpoints GET/POST para fuentes y artículos; ambos restringidos mediante `isLocalRequest`, que comprueba el Host local. Esto no es autenticación de usuario.
- Validación de URLs de fuentes y artículos limitada a HTTP/HTTPS; rechaza credenciales embebidas y hosts `localhost`, subdominios `.localhost` y dominios `.local`.
- Esta validación no constituye protección SSRF completa: no se realizan fetches externos y cualquier futuro fetcher debe validar IPs resueltas, redirecciones y destinos en cada salto.
- CI #39 para el commit de código `fbed5786f2fffbf5f90d3315890beabba6e94c9b` confirmado como SUCCESS el 2026-12-22: instalación, typecheck y build finalizaron correctamente. No equivale a pruebas unitarias de negocio.
- El repositorio figura como público; no versionar secretos ni información privada.
- Acuerdos: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).
- Última bitácora: [Futuro 7](./FUTURO-7.md).

## Pendiente
- Agregar pruebas automatizadas específicas de validación URL, persistencia SQLite, deduplicación, claves foráneas y endpoints; incorporarlas a CI.
- Autenticación real y revisión de configuración antes de cualquier despliegue remoto.
- Ingesta/verificación automática de fuentes con mitigaciones SSRF completas.
- CRUD completo, filtros y paginación.
- Adaptadores de IA, scheduler de 30 minutos y oficina virtual 3D conectada a actividad real.
- Revisar secretos/configuración de cuenta: los valores de secretos no son accesibles mediante las herramientas de lectura utilizadas.
- Apertura automática de chats y transferencia de historial privado: no soportada por el protocolo actual.

## Próximo paso recomendado
Introducir pruebas automatizadas ejecutables para la validación de URLs y persistencia SQLite, integrarlas como paso obligatorio del workflow de CI y comprobar que fallan ante entradas inválidas. No exponer las APIs fuera del entorno local hasta incorporar autenticación apropiada.

## Continuidad
Al iniciar una sesión, leer este archivo, el protocolo, la referencia fundacional y la última bitácora. Verificar siempre el HEAD y el estado real del repositorio; no asumir que las descripciones anteriores siguen vigentes.
