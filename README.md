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
El objetivo es ejecutar ciclos cada 30 minutos: recopilar información mediante fuentes identificables, analizarla, contrastar fuentes, registrar resultados y distribuir informes y tareas. Roberto coordina; Julito supervisa. Los informes deben conservar fuentes, fechas, trazabilidad y nivel de confianza.

La plataforma también contempla una oficina virtual 3D conectada a actividad real. Estos ciclos y la oficina 3D son objetivos de producto, no funciones actualmente activas.

## Estado actual
La base Next.js/React/TypeScript, el panel inicial, SQLite y las APIs locales de tareas, fuentes y artículos están implementados. Hay pruebas automatizadas de validación de URLs integradas en CI. La ingesta externa, agentes de IA, alertas, scheduler y oficina 3D interactiva todavía están pendientes.

## Desarrollo local
Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```
Abrir http://localhost:3000.

## Validación
```bash
npm run typecheck
npm test
npm run build
```

La suite actual usa el runner nativo `node:test` y cubre validación de URLs. Las pruebas de integración SQLite y de endpoints siguen pendientes.

Ver [docs/architecture.md](docs/architecture.md) y [docs/local-runtime.md](docs/local-runtime.md). La gestión de tareas y la base SQLite se ejecutan localmente; `.local/` está excluida de Git. No guardar claves ni secretos en Git: usar variables de entorno y secretos del entorno de ejecución.

## Continuidad entre sesiones
GitHub es la fuente persistente del proyecto. Antes de continuar, leer [el estado actual](docs/CURRENT-STATE.md), [el protocolo de continuidad](docs/continuity-protocol.md) y la última bitácora numerada. La continuidad documental no abre chats ni transfiere automáticamente el historial privado de ChatGPT.
