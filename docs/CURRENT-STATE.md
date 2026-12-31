# Elfuturo — estado actual

**Última sesión registrada:** Futuro 16  
**Última actualización:** 2026-12-31  
**Último commit de código:** `67cf7e1b5170feb143d278f01f2eed9959b6a102`  
**Última bitácora:** [FUTURO-16.md](./FUTURO-16.md)

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Persistencia y operaciones de fuentes/artículos separadas y cubiertas por pruebas CI.
- Suite node:test para URLs, esquema SQLite, CRUD de inteligencia, parser de Host, límites HTTP y cuerpos JSON.
- Futuro 15: guard JSON común incorporado en fuentes y artículos.
- GitHub Actions #94–#100: todas terminaron `completed / success` al verificar el 2026-12-31.
- El repositorio es público: no versionar secretos ni datos privados.
- GitHub es la fuente persistente de continuidad; no lee ni transfiere chats privados.

## Riesgo de seguridad conocido
- `isLocalRequest` confía solo en el encabezado HTTP `Host`. Un cliente puede falsificar ese encabezado; no autentica ni prueba que la conexión provenga de loopback.
- Mantener las APIs fuera de exposición pública. Antes de cualquier acceso remoto, implementar autenticación real y una frontera de red verificable. No confiar en `Host`, `Origin` o `X-Forwarded-Host` como prueba de identidad.
- No se ha implementado protección SSRF completa porque todavía no existe ingesta externa.

## Pendiente
- Diseñar y probar una frontera de red real para las APIs locales.
- Pruebas de integración HTTP de handlers (403/400/201, JSON malformado y límites).
- Confirmar alertas de dependencias con advisory y árbol actual antes de actualizar paquetes.
- Autenticación real antes de cualquier acceso remoto.
- Mitigaciones SSRF completas antes de cualquier fetch externo.
- Ingesta automática, adaptadores IA, scheduler de 30 minutos, alertas y oficina virtual 3D conectada a actividad real.

## Próximo paso recomendado
Resolver primero el límite de confianza de las APIs locales: documentar y probar el enlace exclusivo a loopback en la capa de ejecución o implementar autenticación real. Después añadir pruebas HTTP de handlers ejecutadas contra un servidor de prueba accesible solo por loopback. No considerar el encabezado `Host` una frontera de seguridad.

## Continuidad
Leer este archivo, el protocolo, la referencia fundacional y la última bitácora al iniciar cada sesión. Verificar siempre HEAD y CI antes de continuar.
