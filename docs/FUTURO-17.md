# Futuro 17 — enlace loopback en comandos estándar

**Fecha:** 2027-01-01

## Contexto recuperado
Se leyeron `docs/CURRENT-STATE.md`, `docs/continuity-protocol.md`, `docs/futuro1-reference.md` y `docs/FUTURO-16.md`. Se verificó el historial de la rama principal y las ejecuciones recientes de GitHub Actions.

## Verificación real
- HEAD previo: `075b93e7ef1e697d752734b73fc04ba66c46729a`.
- CI #94–#103: `completed / success` al consultar el historial el 2027-01-01.
- El repositorio continúa público.
- `scripts/start-windows.ps1` ya ejecutaba Next.js con `--hostname 127.0.0.1`, pero los scripts npm genéricos `dev` y `start` no fijaban esa dirección.

## Decisión técnica
La prioridad era reducir la posibilidad de exponer accidentalmente las APIs locales al usar los comandos estándar. Se configuraron ambos scripts npm para enlazar explícitamente a loopback:
- `npm run dev` → `next dev --hostname 127.0.0.1`
- `npm start` → `next start --hostname 127.0.0.1`

Esto aplica a los comandos estándar documentados; no garantiza que plataformas de despliegue alternativas respeten esta configuración ni sustituye autenticación. El control `Host` en `isLocalRequest` permanece como filtro auxiliar y no como identidad.

## Archivos modificados
- `package.json`: bind explícito a loopback para desarrollo y producción.
- `docs/local-runtime.md`: documenta la restricción y advertencia para despliegues alternativos.
- `README.md`: actualiza comandos y URL local.
- `docs/CURRENT-STATE.md`: estado y siguiente paso.
- `docs/FUTURO-17.md`: esta bitácora.

## Commits
- Código: `0c637a5aee615b06b83ce8bc08043432a17fd531`.
- Runtime docs: `63b965ace8ff6b0b13fd7ba4daf1cab6d0ef822d`.
- README: `ab6e1617f2b1c6527bfd7d702b9f991a0473bd8d`.
- Estado: `bd11e667af1355eae5f5ab5871b521fc10ec3dd9`.
- El commit de esta bitácora se registra al crear el archivo; el commit final de estado se actualizará después.

## Pruebas y límites
- Se verificó el historial remoto de CI anterior: #94–#103 SUCCESS.
- No se ejecutó localmente `npm run dev` ni `npm start`; por tanto, el bind nuevo aún no tiene prueba de socket observada en esta sesión.
- El cambio de scripts será sometido al workflow CI, que ejecuta typecheck, node:test y build, pero ese workflow no prueba el bind TCP.
- No se añadieron dependencias, no se tocaron datos SQLite y no se usaron credenciales.

## Próximos pasos
1. Confirmar la CI del commit de código y los commits documentales de Futuro 17.
2. Añadir una prueba de humo de servidor que verifique el bind en loopback sin abrir puertos públicos.
3. Añadir pruebas HTTP de handlers para errores y creación válida.
4. Implementar autenticación antes de cualquier exposición remota.
5. Revisar dependencias con avisos actuales y árbol de dependencias antes de actualizarlas.

## Cierre
Se redujo el riesgo de exposición accidental en los comandos npm estándar, pero no se declara una frontera de seguridad integral. Los despliegues alternativos deben mantener el servicio inaccesible desde interfaces externas.