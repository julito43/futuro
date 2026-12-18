# Futuro 1 — visión y modelo operativo de Elfuturo

Este documento consolida los acuerdos recuperados de la conversación **futuro1** y sirve como referencia para continuar el proyecto. Si una función figura como objetivo o pendiente, no debe presentarse como activa hasta que exista implementación y una prueba verificable.

## Identidad y propósito

- Nombre definitivo: **Elfuturo** (reemplaza el nombre de trabajo NEXUS).
- Objetivo: plataforma profesional, mobile-first e instalable como PWA para investigar economía global, mercados e inversiones, avances tecnológicos, inteligencia artificial, energía e infraestructura.
- Los informes deben incluir fuentes verificables, URL, fecha de publicación y recopilación, y separar claramente **hechos, estimaciones y opiniones**.
- Cada afirmación relevante debe conservar trazabilidad y una explicación del nivel de confianza. No inventar datos ni presentar estimaciones como hechos.

## Dirección y equipo

- **Julito:** jefe y director general; supervisión y decisiones estratégicas.
- **Roberto:** ingeniero jefe de operaciones. Analiza las tareas, las procesa, decide cómo dividirlas y distribuye la información de la forma más eficiente.
- **Nicolas:** economía global.
- **Brea:** mercados e inversiones.
- **Nancy:** diseño y experiencia; ambientación de la oficina virtual.
- **Hugo:** bases de datos e información.
- **Naza:** inteligencia artificial y tecnología.
- **Sol:** energía e infraestructura.
- **Gonza:** verificación, auditoría y riesgos.

Roberto coordina el trabajo de los especialistas y consolida sus resultados para la supervisión de Julito. Los nombres representan roles del sistema; no implican que existan personas o agentes autónomos conectados todavía.

## Ciclo de inteligencia objetivo

Frecuencia deseada: **cada 30 minutos**.

1. Recopilar novedades relevantes de fuentes identificables.
2. Clasificar por área, relevancia, fecha y tipo de afirmación.
3. Analizar contexto, impacto, escenarios y oportunidades.
4. Contrastar fuentes y revisar riesgos; Gonza cumple la función de verificación.
5. Registrar resultados, fuentes y marcas temporales.
6. Roberto consolida y asigna tareas o informes.
7. Distribuir el resumen para la supervisión de Julito.
8. Registrar errores, límites de cuota y tareas pendientes para el siguiente ciclo.

La frecuencia de 30 minutos es un requisito de diseño. No debe afirmarse que está activa hasta que el scheduler, las fuentes, la persistencia y las ejecuciones estén configurados y probados. Los horarios de GitHub Actions pueden retrasarse; no son una garantía de ejecución exacta.

## Inteligencias artificiales y política de costos

Elfuturo debe poder integrar múltiples proveedores mediante adaptadores intercambiables. Proveedores prioritarios a evaluar:

- OpenAI / ChatGPT.
- Google Gemini.
- Anthropic Claude.
- Modelos abiertos ejecutados localmente, por ejemplo mediante Ollama.
- Otros proveedores compatibles que aporten valor y tengan condiciones transparentes.

Reglas:
- Priorizar planes gratuitos, cuotas gratuitas y modelos locales; no asumir que una API es gratuita por tener un chat gratuito.
- Respetar límites, términos y políticas de cada proveedor. No eludir cuotas, crear cuentas para evadir límites ni rotar credenciales de forma abusiva.
- Si un proveedor falla o alcanza su cuota, pasar a otro proveedor **solo si está configurado y disponible legalmente**; si no, dejar la tarea en cola y registrar el motivo.
- Seleccionar el modelo según tarea, calidad, latencia, privacidad y costo.
- Comparar respuestas cuando el riesgo lo justifique; conservar fuentes y razonamiento verificable, no solo una respuesta generada.
- Las claves se guardan únicamente en variables de entorno o secretos del entorno de despliegue. Nunca versionar claves, tokens ni credenciales.
- No contratar servicios, activar planes pagos ni incurrir en gastos sin aprobación explícita de Julito.

## Oficina virtual 3D

Objetivo de producto: una oficina virtual 3D explorable con espacios de trabajo, puestos para los integrantes, presencia/actividad, tareas asignadas y estados. Nancy lidera la experiencia visual. La oficina debe reflejar actividad real del sistema: no simular agentes trabajando cuando no haya ejecuciones registradas.

## Continuidad entre conversaciones y sesiones

Mantener una bitácora secuencial:
- Futuro 1, Futuro 2, Futuro 3 y siguientes.
- Cada entrega registra fecha, objetivo, decisiones, archivos modificados, pruebas ejecutadas, resultados, errores y próximos pasos.
- Al iniciar una nueva sesión, leer la última bitácora y continuar desde el último estado verificado.
- No declarar que se abrió una conversación nueva automáticamente: esa continuidad debe implementarse mediante un proceso externo autorizado; mientras tanto, los documentos versionados son la fuente de continuidad.

## Estado verificado del repositorio al incorporar esta referencia

El repositorio ya contiene una base Next.js/React/TypeScript, panel inicial, PWA manifest, API local de tareas con SQLite, documentación de arquitectura y ejecución local, y un workflow de CI. La documentación existente indica que la recopilación externa, los agentes autónomos, los ciclos de 30 minutos, las alertas y la oficina 3D todavía no están implementados.

Este documento consolida requisitos; no convierte los objetivos pendientes en funcionalidades activas.

## Principios de seguridad y operación

- Mantener la privacidad de los datos locales y no publicar información sensible.
- Aplicar permisos mínimos y separar configuración pública de secretos.
- No borrar datos ni modificar de forma destructiva recursos existentes.
- Registrar acciones automatizadas y permitir detenerlas.
- Requerir aprobación humana para gastos, publicación de información sensible, operaciones financieras reales o cambios destructivos.
- Mostrar claramente el estado: implementado, configurado, probado, pendiente o bloqueado.

## Próximos hitos sugeridos

1. Verificar el panel y las APIs existentes con typecheck, lint y build.
2. Definir el esquema de fuentes y registros de inteligencia con procedencia y clasificación.
3. Diseñar el contrato común de proveedores de IA y su enrutador con límites de costo/cuota.
4. Incorporar persistencia de informes y bitácora de ciclos.
5. Configurar el scheduler de 30 minutos y alertas, con observabilidad y protección contra ejecuciones duplicadas.
6. Implementar la oficina virtual 3D conectada a tareas y estados reales.
7. Completar autenticación, roles, despliegue y controles de acceso antes de exponer servicios privados.
