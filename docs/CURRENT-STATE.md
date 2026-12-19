# Elfuturo — estado actual

**Última sesión registrada:** Futuro 4  
**Última actualización:** 2026-12-19  
**Último commit de cierre:** `15fc3a1d7dc465006d94a06199b634bcbc11a54c`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones de dominio para crear/listar fuentes y crear/listar artículos.
- Endpoints locales GET/POST para fuentes y artículos; ambos protegidos por `isLocalRequest`.
- CI del commit base anterior a Futuro 4 completado con éxito. Los cambios de Futuro 4 todavía no tienen resultado de CI confirmado.
- Acuerdos: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).
- Última bitácora: [Futuro 4](./FUTURO-4.md).

## Pendiente
- Pruebas automatizadas de persistencia, validación, deduplicación y endpoints.
- Revisión de autenticación y controles antes de despliegue público.
- Ingesta/verificación automática de fuentes.
- CRUD completo de artículos y fuentes.
- Adaptadores de IA, scheduler de 30 minutos y oficina virtual 3D conectada a actividad real.
- Apertura automática de chats y transferencia de historial privado: no soportada por el protocolo actual.

## Próximo paso recomendado
Agregar pruebas automatizadas de las operaciones de fuentes/artículos y verificar typecheck/build mediante CI. Luego revisar controles de acceso antes de exponer cualquier endpoint.

## Continuidad
Al iniciar una sesión, leer este archivo, el protocolo, la referencia fundacional y la última bitácora. Verificar siempre el HEAD y el estado real del repositorio; no asumir que las descripciones anteriores siguen vigentes.
