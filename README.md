# Elfuturo

Plataforma mobile-first de inteligencia económica y avances tecnológicos.

## Visión
Reunir economía global, mercados e inversiones, tecnología e IA, energía e infraestructura en un centro de operaciones supervisado por Julito.

## Organización
- **Julito:** jefe y director general.
- **Roberto:** ingeniero jefe de operaciones; organiza y distribuye tareas e información.
- **Nicolas:** economía global.
- **Brea:** mercados e inversiones.
- **Nancy:** diseño y experiencia.
- **Hugo:** bases de datos e información.
- **Naza:** inteligencia artificial y tecnología.
- **Sol:** energía e infraestructura.
- **Gonza:** verificación, auditoría y riesgos.

## Funcionamiento previsto
El objetivo es ejecutar ciclos cada 30 minutos: recopilar información mediante fuentes identificables, analizarla, contrastarla, registrar resultados y distribuir informes y tareas. Roberto coordina; Julito supervisa. Los informes deben conservar fuentes, fechas, trazabilidad y nivel de confianza.

La recopilación externa, los agentes de IA, el scheduler y la oficina 3D conectada a actividad real son objetivos de producto, no funciones activas.

## Estado actual
La base Next.js/React/TypeScript, el panel inicial, SQLite y las APIs locales de tareas, fuentes y artículos están implementados. La suite node:test cubre validadores y persistencia. GitHub Actions #104–#109 finalizaron SUCCESS el 2027-01-02. Futuro 18 incorpora dos pruebas estáticas para proteger la configuración loopback de los scripts npm; su CI aún debe confirmarse.

**Aviso de seguridad:** el control actual de API basado en el encabezado HTTP `Host` no autentica al cliente y puede falsificarse. No debe considerarse una frontera de red ni protección frente a solicitudes remotas. Mantener el servicio limitado a loopback mediante la capa de ejecución/red hasta implementar autenticación real y pruebas de integración HTTP. La nueva prueba verifica configuración, no un socket real. No exponer estas APIs públicamente.

## Desarrollo local
Requiere Node.js 20 o superior.

```bash
npm install
npm run dev # enlazado únicamente a 127.0.0.1
```
Abrir http://127.0.0.1:3000. `npm start` también enlaza exclusivamente a `127.0.0.1`. No desplegar con bind público hasta incorporar autenticación real y controles de red.

## Validación
```bash
npm run typecheck
npm test
npm run build
```

La suite usa el runner nativo `node:test`. Las pruebas de integración HTTP de handlers y la prueba de socket TCP real siguen pendientes.

Ver [docs/architecture.md](docs/architecture.md) y [docs/local-runtime.md](docs/local-runtime.md). No guardar claves ni secretos en Git: usar variables de entorno y secretos del entorno de ejecución.

## Continuidad entre sesiones
GitHub es la fuente persistente del proyecto. Antes de continuar, leer [el estado actual](docs/CURRENT-STATE.md), [el protocolo de continuidad](docs/continuity-protocol.md) y la última bitácora numerada. La continuidad documental no abre chats ni transfiere automáticamente el historial privado de ChatGPT.
