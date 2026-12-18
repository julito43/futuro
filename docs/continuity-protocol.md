# Continuidad operativa de Elfuturo

## Objetivo

Conservar el contexto de trabajo entre conversaciones sin depender de la memoria del chat. GitHub es la fuente persistente de verdad del proyecto.

## Límites importantes

- Este repositorio no puede leer por sí solo el historial privado de ChatGPT ni detectar cuánto contexto le queda a una conversación.
- GitHub Actions no puede crear ni abrir conversaciones de ChatGPT, ni reenviar mensajes a ellas, salvo que exista una integración externa explícita y autorizada.
- Una automatización programada puede preparar recordatorios o tareas, pero no equivale a detectar el agotamiento de un chat.
- Por lo tanto, el relevo se hace mediante archivos versionados y se recupera al comenzar la siguiente sesión. No se debe afirmar que el traspaso conversacional es automático hasta implementar y probar una integración que realmente lo haga.

## Archivos de continuidad

- `docs/CURRENT-STATE.md`: índice breve del estado vigente, próximo paso y última sesión.
- `docs/futuro1-reference.md`: acuerdos fundacionales recuperados de Futuro 1.
- `docs/FUTURO-N.md`: bitácora secuencial de cada sesión posterior.
- `docs/continuity-protocol.md`: este procedimiento.

## Procedimiento obligatorio al comenzar una sesión

1. Leer `docs/CURRENT-STATE.md`.
2. Leer la última bitácora `docs/FUTURO-N.md` indicada allí.
3. Consultar `docs/futuro1-reference.md` para los acuerdos permanentes cuando sea necesario.
4. Verificar el estado real del repositorio y no asumir que el estado descrito en una bitácora sigue vigente.
5. Continuar desde el próximo paso pendiente, evitando repetir trabajo ya verificado.

## Procedimiento obligatorio al cerrar o transferir una sesión

1. Crear la siguiente bitácora numerada, sin sobrescribir las anteriores.
2. Registrar objetivo, decisiones, cambios, pruebas y resultados reales, errores y bloqueos.
3. Actualizar `docs/CURRENT-STATE.md` con el último número, commit y siguiente paso.
4. Incluir enlaces a los commits o archivos relevantes.
5. Si no se ejecutó una prueba, marcarla como pendiente; nunca inventar resultados.
6. Si no se pudo completar una tarea, dejar instrucciones concretas para retomarla.

## Plantilla de bitácora

Cada bitácora debe incluir:
- Número y fecha.
- Objetivo de la sesión.
- Contexto recuperado.
- Decisiones nuevas y decisiones que siguen vigentes.
- Archivos creados/modificados.
- Pruebas ejecutadas y resultado.
- Errores, riesgos y limitaciones.
- Próximos pasos ordenados por prioridad.
- Commit de cierre.

## Automatización futura

Para lograr la apertura y el traspaso real entre chats se necesitaría una integración externa compatible con ChatGPT que pueda leer/exportar el contexto autorizado y crear o iniciar una conversación nueva. Debe respetar permisos, privacidad y límites de la plataforma. No almacenar cookies, sesiones del navegador ni credenciales personales en el repositorio. No implementar automatización de interfaz frágil ni extracción no autorizada del historial.

## Estado

Este protocolo proporciona continuidad documental verificable. No crea chats nuevos ni envía mensajes automáticamente.
