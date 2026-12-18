# Futuro 2 — continuidad operativa

**Fecha:** 2026-12-18

## Objetivo

Resolver la continuidad entre conversaciones para que el trabajo de Elfuturo no dependa de recordar manualmente todo el historial.

## Contexto recuperado

- El nombre definitivo del proyecto es Elfuturo.
- Julito dirige el proyecto y Roberto coordina operaciones.
- Futuro 1 estableció la visión, el equipo, los requisitos de inteligencia económica/tecnológica, las fuentes verificables, el ciclo objetivo de 30 minutos y la oficina virtual 3D.
- La base técnica ya existe; la automatización de agentes y la oficina 3D todavía no están activas.
- La referencia fundacional está en [futuro1-reference.md](./futuro1-reference.md).

## Decisión principal

La fuente de verdad entre sesiones será el repositorio GitHub. Las bitácoras numeradas conservarán las decisiones y el avance comprobado. No se prometerá apertura automática de chats ni lectura del historial privado mientras no exista una integración autorizada y probada.

## Trabajo realizado en esta sesión

- Se definió el procedimiento de inicio y cierre de sesiones.
- Se añadió un índice persistente de estado actual.
- Se documentaron explícitamente las limitaciones técnicas de la continuidad automática de ChatGPT.
- Se estableció que las bitácoras anteriores no deben sobrescribirse.

## Pruebas

- Lectura de `package.json`, `.github/workflows/ci.yml`, `README.md` y `docs/futuro1-reference.md` mediante GitHub.
- No se ejecutó typecheck ni build en esta sesión.
- No se probó la apertura automática de conversaciones porque no existe una integración habilitada para esa operación.

## Limitaciones y riesgos

- No hay acceso programático garantizado al historial íntegro de chats desde este repositorio.
- GitHub Actions no puede iniciar una conversación nueva de ChatGPT por sí solo.
- El sistema de archivos persistentes mantiene el contexto del proyecto, pero no replica cada mensaje literal.

## Próximos pasos

1. Diseñar el esquema de datos de inteligencia: fuente, publicación, artículo, afirmación, informe y ejecución.
2. Implementar persistencia y trazabilidad de fuentes.
3. Diseñar adaptadores de proveedores de IA con control de costos y cuotas.
4. Implementar scheduler y observabilidad, respetando límites reales de la plataforma.
5. Evaluar una integración oficial/autorizada para continuidad conversacional solo si existe una API compatible.

## Estado al cierre

La continuidad documental queda especificada, pero no debe describirse como transferencia automática entre chats.
