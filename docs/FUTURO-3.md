# Futuro 3 — primera estructura persistente de inteligencia

**Fecha:** 2026-12-18

## Objetivo
Avanzar desde la API local de tareas hacia la persistencia de inteligencia con procedencia y trazabilidad, sin conectar proveedores ni generar costos.

## Contexto verificado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md`, `docs/FUTURO-2.md`, `README.md`, `package.json`, `lib/database.ts` y el workflow CI. El último commit previo era `6670c26750f7f880dfda43737e9bbb051cd2b06d`. No existe una bitácora posterior a Futuro 2 en la rama consultada.

## Trabajo realizado
- Se amplió la inicialización SQLite de forma aditiva con tablas para fuentes, artículos, ejecuciones e informes.
- Se agregaron claves foráneas, restricciones de clasificación/confianza/estado e índices temporales y por categoría.
- La migración usa `CREATE TABLE/INDEX IF NOT EXISTS`, por lo que no elimina ni reemplaza las tablas de tareas existentes.
- No se conectaron APIs externas ni se leyeron secretos.

## Archivos modificados
- `lib/database.ts`: esquema persistente inicial para inteligencia.

## Pruebas y resultados
- Lectura remota del código y confirmación de que el cambio se aplicó mediante GitHub.
- No se ejecutaron `npm install`, typecheck, build ni pruebas SQLite en un runtime; quedan pendientes.
- El workflow CI existente valida typecheck y build al recibir el push, pero no se afirma que haya pasado sin consultar su resultado.

## Limitaciones
- Todavía no hay funciones CRUD ni endpoints para estas entidades.
- No hay ingesta de fuentes, deduplicación semántica, informes generados ni scheduler.
- La columna de confianza admite valores de 0 a 1; su significado y calibración deberán documentarse en la capa de dominio.
- La base SQLite sigue siendo local al entorno de ejecución.

## Próximos pasos
1. Agregar funciones tipadas y validaciones para registrar fuentes y artículos, con deduplicación por URL.
2. Crear endpoints locales de lectura/escritura con controles de entrada y pruebas.
3. Incorporar tests de migración y persistencia en CI.
4. Solo después, diseñar adaptadores de IA con límites explícitos de costo/cuota y sin activar proveedores pagos.

## Commit de cierre
Se actualizará el índice de estado al finalizar los commits de documentación de esta sesión.
