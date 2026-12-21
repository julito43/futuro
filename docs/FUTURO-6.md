# Futuro 6 — endurecimiento inicial de URLs de inteligencia

**Fecha:** 2026-12-21

## Objetivo
Continuar desde Futuro 5 y reducir riesgos en la validación de URLs antes de implementar ingesta externa.

## Contexto recuperado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md`, `docs/FUTURO-5.md`, `README.md`, `package.json`, `lib/database.ts`, las dos rutas API y el workflow de CI. El historial remoto más reciente disponible confirmó como HEAD inicial `ef02b2ace8d08be3f09bca7921ad3ad619d59413`; no había commits posteriores a Futuro 5.

## Trabajo realizado
- Endurecida la validación compartida de URLs de fuentes y artículos en `lib/database.ts`.
- Se siguen aceptando únicamente esquemas HTTP/HTTPS.
- Ahora se rechazan URLs con usuario o contraseña embebidos.
- Ahora se rechazan nombres de host `localhost`, subdominios `.localhost` y nombres terminados en `.local`.
- No se modificó la ingesta (que continúa sin implementarse) ni se realizaron solicitudes de red.

## Pruebas y resultados
- Lectura remota de los archivos de continuidad, persistencia, rutas API, configuración y bitácora anterior.
- Historial de commits consultado antes de modificar.
- Commit de código aceptado por GitHub: `fbed5786f2fffbf5f90d3315890beabba6e94c9b`.
- No se ejecutaron typecheck, build ni pruebas automatizadas en un entorno local durante esta sesión. La ejecución CI #39 para el commit de código estaba `in_progress` al consultar GitHub; no se afirma éxito ni fallo.

## Riesgos y límites
- Esta validación no evita SSRF por IPs literales privadas, resolución DNS hacia redes privadas, DNS rebinding, redirecciones o cambios de destino. Antes de crear un fetcher habrá que validar cada IP resuelta, bloquear rangos no públicos, controlar redirecciones y limitar tiempo/tamaño de respuesta.
- El control `isLocalRequest` no es autenticación; no desplegar las APIs remotamente.
- No se agregaron pruebas específicas porque no hay runner de pruebas configurado y no se ejecutó instalación de dependencias. La incorporación de pruebas ejecutables sigue siendo prioritaria.
- Sin credenciales ni servicios externos; sin gastos.

## Próximos pasos
1. Consultar el resultado CI del commit de código.
2. Incorporar un runner de pruebas compatible con el proyecto y pruebas de validación/persistencia.
3. Completar autenticación antes de acceso remoto.
4. Diseñar la ingesta con mitigaciones SSRF a nivel DNS/IP/redirecciones.

## Commit de cierre
Commit de código: `fbed5786f2fffbf5f90d3315890beabba6e94c9b`. Commit de bitácora: `483294f32d0b74ae32270ee24c71805075ffef1c`. Commit del estado actual: `7c7ceab92d464ab0f3130f57ec32dac615d47161`.
