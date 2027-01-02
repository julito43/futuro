# Futuro 18 — regresión de configuración loopback

**Fecha:** 2027-01-02

## Contexto recuperado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-17.md`. Se consultaron los commits recientes y GitHub Actions del repositorio público `julito43/futuro`.

## Verificación real al iniciar
- HEAD previo: `01d130fb3a1f1a5208e4861a049a2d5727859d79`.
- CI #104–#109: `completed / success` al consultar el 2027-01-02.
- No había commits posteriores a Futuro 17.
- Los scripts `dev` y `start` ya incluyen `--hostname 127.0.0.1`.

## Trabajo realizado
Se agregó `tests/runtime-bind-config.test.mjs`, con dos pruebas:
1. Comprueba que los scripts estándar `dev` y `start` declaran explícitamente `127.0.0.1`.
2. Comprueba que no declaran bind a `0.0.0.0` ni `::`.

Estas son pruebas de regresión estática de configuración. **No prueban la apertura real de un socket TCP ni la inaccesibilidad desde otra interfaz**. Tampoco reemplazan las pruebas HTTP de handlers ni autenticación.

## Archivos
- Nuevo: `tests/runtime-bind-config.test.mjs`.
- Esta bitácora: `docs/FUTURO-18.md`.
- `docs/CURRENT-STATE.md` y `README.md` se actualizan en commits siguientes.

## Pruebas y resultados
- Pruebas agregadas: 2, aún no ejecutadas localmente en esta sesión.
- CI del nuevo commit: pendiente de ejecución/resultado al cierre.
- CI anterior #104–#109: SUCCESS.
- No se realizó despliegue ni se abrió un puerto de red.

## Riesgos y límites
- El guard basado en HTTP `Host` no autentica al cliente y puede falsificarse.
- El bind loopback se documenta para comandos npm estándar; despliegues alternativos deben imponer su propia frontera de red.
- No se añadieron dependencias ni se usaron credenciales.
- No se modificó la base SQLite ni se habilitó ingesta externa.

## Próximos pasos
1. Confirmar CI del test nuevo.
2. Incorporar pruebas de integración HTTP para handlers (403/400/201, JSON inválido y validación de campos).
3. Definir una autenticación real antes de cualquier acceso remoto.
4. Revisar avisos de dependencias con advisory y árbol actual antes de actualizar.
5. Diseñar protección SSRF antes de cualquier fetch externo.

## Commit
- Test inicial: `2d1d14ecc44af8e2aed7ec97273a85dc771916f3`.
- Corrección de los matchers regex: `84d526752ad063269f9610ea9e63acfa5b8e7bef`.
- Bitácora: `855e3792ed7bf7cb1253c71c6d059bc5e5b88c4b`.
- README: `1113c3a6c8d2b12be59424158c690cbaa513da09`.
- Estado: actualizado en commit posterior.
