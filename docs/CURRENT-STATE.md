# Elfuturo — estado actual

**Última sesión registrada:** Futuro 18  
**Última actualización:** 2027-01-02  
**Último commit de código:** `84d526752ad063269f9610ea9e63acfa5b8e7bef`  
**Último commit de documentación:** `1113c3a6c8d2b12be59424158c690cbaa513da09` (README); bitácora `855e3792ed7bf7cb1253c71c6d059bc5e5b88c4b`  
**Última bitácora:** [FUTURO-18.md](./FUTURO-18.md)

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Persistencia y operaciones de fuentes/artículos separadas y cubiertas por pruebas CI.
- Suite node:test para URLs, esquema SQLite, CRUD de inteligencia, parser de Host, límites HTTP y cuerpos JSON.
- Los comandos npm estándar `dev` y `start` declaran `--hostname 127.0.0.1`.
- Futuro 18 añade dos pruebas de regresión estática para impedir que esos comandos pierdan el bind explícito a loopback; se corrigieron sus patrones regex en el commit `84d5267` tras inspección del archivo.
- GitHub Actions #104–#109 terminaron `completed / success` al verificar el 2027-01-02; corresponden a los cambios anteriores a Futuro 18.
- El repositorio es público: no versionar secretos ni datos privados.
- GitHub es la fuente persistente de continuidad; no lee ni transfiere chats privados.

## Riesgo de seguridad conocido
- `isLocalRequest` sigue usando `Host` como filtro auxiliar y no autentica al cliente. Los scripts npm estándar enlazan a `127.0.0.1`, pero esto no prueba el comportamiento de despliegues alternativos.
- La prueba Futuro 18 inspecciona la configuración de scripts; no prueba un socket real ni aislamiento de interfaces.
- Mantener las APIs fuera de exposición pública. Antes de cualquier acceso remoto, implementar autenticación real y una frontera de red verificable. No confiar en `Host`, `Origin` o `X-Forwarded-Host` como prueba de identidad.
- No se ha implementado protección SSRF completa porque todavía no existe ingesta externa.

## Pendiente
- Ejecutar y confirmar CI del commit final `84d5267`; las dos nuevas pruebas no se ejecutaron localmente en esta sesión.
- Añadir una prueba de humo TCP controlada para verificar el bind real a loopback y el rechazo desde interfaces externas.
- Pruebas de integración HTTP de handlers (403/400/201, JSON malformado y límites).
- Confirmar alertas de dependencias con advisory y árbol actual antes de actualizar paquetes.
- Autenticación real antes de cualquier acceso remoto.
- Mitigaciones SSRF completas antes de cualquier fetch externo.
- Ingesta automática, adaptadores IA, scheduler de 30 minutos, alertas y oficina virtual 3D conectada a actividad real.

## Próximo paso recomendado
Confirmar CI Futuro 18. Después, añadir una prueba de humo TCP que inicie el servidor en un puerto efímero o asignado de forma segura y verifique el bind real a loopback; no afirmar que una prueba estática equivale a una comprobación de red. Continuar con pruebas HTTP de handlers y autenticación antes de cualquier exposición remota.

## Continuidad
Leer este archivo, el protocolo, la referencia fundacional y la última bitácora al iniciar cada sesión. Verificar siempre HEAD y CI antes de continuar.
