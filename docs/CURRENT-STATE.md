# Elfuturo — estado actual

**Última sesión registrada:** Futuro 17  
**Última actualización:** 2027-01-01  
**Último commit de código:** `0c637a5aee615b06b83ce8bc08043432a17fd531`  
**Último commit de documentación:** `de7e0f697498048516b12b63024dd0440e766d72`  
**Última bitácora:** [FUTURO-17.md](./FUTURO-17.md)

## Estado verificado
- Base Next.js / React / TypeScript, panel inicial y PWA manifest.
- API local de tareas con SQLite.
- Persistencia y operaciones de fuentes/artículos separadas y cubiertas por pruebas CI.
- Suite node:test para URLs, esquema SQLite, CRUD de inteligencia, parser de Host, límites HTTP y cuerpos JSON.
- Futuro 15: guard JSON común incorporado en fuentes y artículos.
- GitHub Actions #94–#103: todas terminaron `completed / success` al verificar el 2027-01-01.
- El repositorio es público: no versionar secretos ni datos privados.
- GitHub es la fuente persistente de continuidad; no lee ni transfiere chats privados.

## Riesgo de seguridad conocido
- `isLocalRequest` sigue usando `Host` como filtro auxiliar y no autentica al cliente. Los scripts npm estándar `dev` y `start` ahora enlazan Next.js explícitamente a `127.0.0.1`; esto limita la escucha local en esos modos, pero un despliegue alternativo debe verificar su bind de red.
- Mantener las APIs fuera de exposición pública. Antes de cualquier acceso remoto, implementar autenticación real y una frontera de red verificable. No confiar en `Host`, `Origin` o `X-Forwarded-Host` como prueba de identidad.
- No se ha implementado protección SSRF completa porque todavía no existe ingesta externa.

## Pendiente
- Mantener los despliegues alternativos limitados a loopback; probar el bind real en cada entorno antes de uso. El filtro Host no sustituye autenticación.
- Pruebas de integración HTTP de handlers (403/400/201, JSON malformado y límites).
- Confirmar alertas de dependencias con advisory y árbol actual antes de actualizar paquetes.
- Autenticación real antes de cualquier acceso remoto.
- Mitigaciones SSRF completas antes de cualquier fetch externo.
- Ingesta automática, adaptadores IA, scheduler de 30 minutos, alertas y oficina virtual 3D conectada a actividad real.

## Próximo paso recomendado
Los comandos npm estándar ya fijan el enlace a loopback. Próximo: pruebas de integración que comprueben la disponibilidad en 127.0.0.1 y la inaccesibilidad desde interfaces externas en un entorno controlado; luego pruebas HTTP de handlers y autenticación antes de cualquier exposición remota. No considerar el encabezado `Host` una frontera de seguridad.

## Continuidad
Leer este archivo, el protocolo, la referencia fundacional y la última bitácora al iniciar cada sesión. Verificar siempre HEAD y CI antes de continuar.
