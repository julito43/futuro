# Futuro 10 — aislamiento y pruebas del esquema SQLite de inteligencia

**Fecha:** 2026-12-25

## Objetivo
Avanzar con el siguiente paso técnico indicado en Futuro 9: aislar el esquema de inteligencia SQLite y agregar pruebas de integración sobre restricciones reales de SQLite.

## Contexto recuperado
Se leyeron docs/CURRENT-STATE.md, docs/continuity-protocol.md, docs/futuro1-reference.md y docs/FUTURO-9.md. Se verificó main, el historial reciente y los archivos de base de datos, endpoints, package y CI. El repositorio sigue público y la conexión GitHub tiene permisos de escritura.

La CI #62 del commit 41c8ae3dcfc507ef3827e247437cf60fc554c054 terminó SUCCESS el 2026-12-25. Sus pasos Install dependencies, Type check, Unit tests y Build finalizaron correctamente: https://github.com/julito43/futuro/actions/runs/51579613113.

## Cambios realizados
- Se extrajo la creación de tablas e índices de inteligencia a lib/intelligence-schema.mjs, con declaración TypeScript lib/intelligence-schema.d.mts.
- lib/database.ts ahora llama al inicializador extraído después de crear las tablas de tareas. La inicialización es aditiva y conserva el esquema de tareas existente.
- Se agregó tests/intelligence-schema.test.mjs con tres pruebas sobre base SQLite :memory:: creación idempotente de tablas, unicidad de URLs y restricciones de clave foránea, clasificación y confianza.
- No se agregaron dependencias ni se modificaron datos persistentes.

## Archivos modificados/creados
- lib/intelligence-schema.mjs
- lib/intelligence-schema.d.mts
- lib/database.ts
- tests/intelligence-schema.test.mjs
- docs/FUTURO-10.md
- docs/CURRENT-STATE.md

## Pruebas y resultados
- No se ejecutaron pruebas localmente en esta sesión.
- La CI #66 para el commit de pruebas d28d4c510a7036da9adf97856dcf6edca0d3f1b0 estaba in_progress al consultar.
- La CI #67 para el commit 9287593e2669a4a9e9e4e55feb7832ac23e24694 estaba queued al consultar.
- Por lo tanto, la nueva suite de SQLite está implementada, pero su resultado sigue pendiente. No afirmar que pasó hasta consultar la ejecución.
- La CI #62 del código anterior sí terminó correctamente; no cubre este cambio.

## Riesgos y límites
- Las pruebas usan SQLite en memoria, aislado por test; todavía no prueban los handlers HTTP ni el ciclo de vida de la base persistente de producción.
- No se implementó autenticación. isLocalRequest no equivale a autenticación.
- No se habilitó fetch externo ni recopilación automática; la validación de URL existente no es una defensa SSRF completa.
- El repositorio continúa público; no almacenar secretos ni datos privados.

## Próximos pasos
1. Verificar CI #66 y #67; corregir cualquier fallo real antes de ampliar funciones.
2. Agregar pruebas de las funciones createIntelligenceSource, createIntelligenceArticle y listados con aislamiento temporal.
3. Añadir pruebas de endpoints y respuestas de error.
4. Implementar autenticación real antes de cualquier acceso remoto.
5. Diseñar defensa SSRF completa antes de cualquier ingesta HTTP externa.

## Costos y seguridad
No se usaron credenciales, no se habilitaron APIs externas, no se contrataron servicios, no se generaron gastos y no se hicieron cambios destructivos.

## Commits de implementación
- Esquema extraído: bd5f1fa077587ada404dd3babda2f2b6ac5506ba
- Declaración de tipos: 9429e69ab86566c206a57edad04360d78a437b39
- Integración en database: 8dab1c8ddc9f2f11a4ea7e2009e6394c32a3457a
- Pruebas SQLite: d28d4c510a7036da9adf97856dcf6edca0d3f1b0
- Corrección de sintaxis JavaScript: 9287593e2669a4a9e9e4e55feb7832ac23e24694