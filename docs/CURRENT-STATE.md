# Elfuturo — estado actual

**Última sesión registrada:** Futuro 5  
**Última actualización:** 2026-12-20  
**Último commit de bitácora:** `07318609fc5c4f555f331079114be5748023299a`  
**HEAD verificado al cierre de Futuro 5:** `43c73c8a41cce966f6da796210849c88acffe79e`

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Esquema persistente para fuentes, artículos, ejecuciones e informes.
- Operaciones para crear/listar fuentes y crear/listar artículos.
- Endpoints GET/POST para fuentes y artículos; ambos restringidos mediante `isLocalRequest`, que comprueba el Host local. Esto no es autenticación de usuario.
- GitHub Actions CI del HEAD `43c73c8` completado con éxito (run 36): https://github.com/julito43/futuro/actions/runs/50483711979.
- El repositorio figura como público; no versionar secretos ni información privada.
- Acuerdos: [Futuro 1](./futuro1-reference.md). Protocolo: [continuity-protocol.md](./continuity-protocol.md).
- Última bitácora: [Futuro 5](./FUTURO-5.md).

## Pendiente
- Pruebas automatizadas específicas de persistencia, validación, deduplicación, claves foráneas y endpoints.
- Autenticación real y revisión de configuración antes de cualquier despliegue remoto.
- Ingesta/verificación automática de fuentes.
- CRUD completo, filtros y paginación.
- Adaptadores de IA, scheduler de 30 minutos y oficina virtual 3D conectada a actividad real.
- Revisión de secretos/configuración de cuenta: los valores de secretos no son accesibles mediante las herramientas de lectura utilizadas.
- Apertura automática de chats y transferencia de historial privado: no soportada por el protocolo actual.

## Próximo paso recomendado
Agregar pruebas automatizadas de las operaciones SQLite y endpoints, integrarlas en CI y comprobar su ejecución. No exponer las APIs fuera del entorno local hasta incorporar autenticación apropiada.

## Continuidad
Al iniciar una sesión, leer este archivo, el protocolo, la referencia fundacional y la última bitácora. Verificar siempre el HEAD y el estado real del repositorio; no asumir que las descripciones anteriores siguen vigentes.
