# Elfuturo — estado actual

**Última sesión registrada:** Futuro 6  
**Última actualización:** 2026-12-21  
**Último commit de código:** `fbed5786f2fffbf5f90d3315890beabba6e94c9b`  
**Último commit de bitácora:** `23259415aef7d0f544fe77b6c250f9c44789d31e`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones para crear/listar fuentes y crear/listar artículos.
- Endpoints GET/POST para fuentes y artículos; ambos restringidos mediante `isLocalRequest`, que comprueba el Host local. Esto no es autenticación de usuario.
- Validación de URLs de fuentes y artículos limitada a HTTP/HTTPS; ahora rechaza credenciales embebidas y hosts `localhost`, `.localhost` y `.local`.
- Esta validación no constituye protección SSRF completa: no se realizan fetches externos y cualquier futuro fetcher debe validar IPs resueltas, redirecciones y destinos en cada salto.
- El repositorio figura como público; no versionar secretos ni información privada.
- Acuerdos: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).
- Última bitácora: [Futuro 6](./FUTURO-6.md).

## Pendiente
- Configurar un runner de pruebas y agregar pruebas automatizadas específicas de persistencia, validación, deduplicación, claves foráneas y endpoints.
- Ejecutar typecheck/build y confirmar CI del último commit.
- Autenticación real y revisión de configuración antes de cualquier despliegue remoto.
- Ingesta/verificación automática de fuentes con mitigaciones SSRF completas.
- CRUD completo, filtros y paginación.
- Adaptadores de IA, scheduler de 30 minutos y oficina virtual 3D conectada a actividad real.
- Revisar secretos/configuración de cuenta: los valores de secretos no son accesibles mediante las herramientas de lectura utilizadas.
- Apertura automática de chats y transferencia de historial privado: no soportada por el protocolo actual.

## Próximo paso recomendado
Consultar el resultado de CI #39 para `fbed5786f2fffbf5f90d3315890beabba6e94c9b` (estaba en curso al cierre); luego introducir pruebas automatizadas ejecutables para la validación y persistencia. No exponer las APIs fuera del entorno local hasta incorporar autenticación apropiada.

## Continuidad
Al iniciar una sesión, leer este archivo, el protocolo, la referencia fundacional y la última bitácora. Verificar siempre el HEAD y el estado real del repositorio; no asumir que las descripciones anteriores siguen vigentes.
