# Futuro 16 — verificación de CI y límite del control local

**Fecha:** 2026-12-31

## Contexto recuperado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-15.md`. Se verificó la rama principal mediante el historial de commits y GitHub Actions.

## Verificación real
- HEAD documental previo: `c9c63ac93d076ee07204838b584d7e0a160c25e7`.
- Último commit de código: `67cf7e1b5170feb143d278f01f2eed9959b6a102`.
- CI #94 a #100: todos `completed / success`.
- La ejecución #100 corresponde al commit documental `c9c63ac9`.
- Esto confirma que los cambios de Futuro 15 y los commits de documentación asociados pasaron el workflow existente. No demuestra pruebas HTTP de handlers, que todavía no existen.

## Hallazgo de seguridad
Se revisó `lib/local-only.ts` y `lib/local-host.mjs`. El control actual decide si una solicitud es local inspeccionando únicamente el encabezado HTTP `Host`. Ese encabezado lo controla el cliente HTTP y puede falsificarse en una solicitud directa; por tanto, no es una frontera de seguridad suficiente ni autenticación. La comprobación debe tratarse como una restricción de desarrollo, no como protección frente a clientes remotos hostiles.

No se cambió el control de acceso en esta sesión porque los handlers de Next.js no exponen de forma portable la dirección TCP del peer en este contexto y no corresponde inventar una solución basada en encabezados igualmente falsificables. No se habilitó acceso remoto.

## Cambios
- Se actualizó `docs/CURRENT-STATE.md` para reflejar CI #94–#100 exitosas y priorizar la corrección arquitectónica del límite local.
- Se actualizó `README.md` para advertir expresamente que el filtro Host no autentica y no debe considerarse protección de red.
- No se modificó código de aplicación ni se añadieron dependencias.

## Pruebas
- Verificación remota de GitHub Actions: #94, #95, #96, #97, #98, #99 y #100, todas SUCCESS.
- No se ejecutaron pruebas locales.
- No se ejecutaron pruebas HTTP de handlers.

## Bloqueos y riesgos
- Hace falta una frontera de acceso verificable: por ejemplo, enlazar el servidor a loopback en la capa de despliegue/servidor y mantenerlo inaccesible desde interfaces externas, o implementar autenticación real con sesiones/tokens y protección CSRF apropiada antes de exponerlo.
- Las alertas de dependencias previamente mencionadas no pueden confirmarse con la evidencia disponible en esta sesión; no se actualizaron paquetes ni se asumió que siguen vigentes.
- No se incorporaron fetch externos ni integraciones de IA.

## Próximos pasos
1. Definir y probar una frontera de red real para las APIs locales; no confiar en `Host` como identidad del cliente.
2. Incorporar pruebas de integración HTTP de GET/POST y JSON malformado, con el servidor de prueba limitado a loopback.
3. Revisar las alertas de dependencias con advisory y árbol de dependencias actuales antes de cambiar versiones.
4. Solo después, diseñar ingesta externa con protección SSRF y autenticación adecuada.

## Cierre
La evidencia de CI de Futuro 15 queda confirmada. El riesgo del control basado en Host queda documentado y explícito. No se modificaron datos persistentes, no se usaron credenciales, no se contrataron servicios ni se generaron gastos.
