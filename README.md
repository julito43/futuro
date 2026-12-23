# Elfuturo

Plataforma mobile-first de inteligencia económica y avances tecnológicos.

## Visión
Reunir economía global, mercados e inversiones, tecnología e IA, energía e infraestructura en un centro de operaciones supervisado por Julito.

## Organización
- **Julito:** jefe y director general.
- **Roberto:** ingeniero jefe de operaciones. Analiza las tareas, las procesa y decide cómo organizar y entregar la información de la manera más eficiente.
- **Nicolas:** economía global.
- **Brea:** mercados e inversiones.
- **Nancy:** diseño y ambientación.
- **Hugo:** base de datos e información.
- **Naza:** inteligencia artificial y tecnología.
- **Sol:** energía e infraestructura.
- **Gonza:** verificación, auditoría y riesgos.

## Funcionamiento previsto
El objetivo es ejecutar ciclos cada 30 minutos: recopilar información mediante subagentes especializados, analizarla, contrastar fuentes, registrar resultados y distribuir informes/tareas. Roberto coordina el procesamiento y la asignación; Julito supervisa. Se buscan oportunidades e ideas sobre futuro, mercados e inversiones. Los informes deben conservar fuentes, fecha, trazabilidad y nivel de confianza.

La plataforma también contempla sectores de trabajo explorables en una oficina virtual 3D, con escritorios, integrantes, actividades y estado de tareas.

## Estado actual
Primera base visual del panel y del organigrama. La base SQLite y las APIs locales de tareas, fuentes y artículos están implementadas. La ingesta externa, los agentes de IA, las alertas, el ciclo automático y la oficina 3D interactiva todavía deben implementarse; no se presentan como funciones ya activas.

## Desarrollo local
Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```
Abrir http://localhost:3000.

## Validación
```bash
npx tsc --noEmit
npm run build
npm test
```

Ver [docs/architecture.md](docs/architecture.md) y [docs/local-runtime.md](docs/local-runtime.md). La gestión de tareas y la base SQLite se ejecutan localmente; la carpeta `.local/` está excluida de Git. No guardar claves ni secretos en Git; usar variables de entorno.

## Pruebas\n\nLa suite usa el runner nativo de Node.js (`node --test`) y cubre la validación de URLs. Se ejecuta mediante `npm test` y forma parte del workflow de CI. Las pruebas de integración SQLite todavía están pendientes.\n\n## Continuidad entre sesiones

La fuente persistente de contexto es GitHub. Antes de continuar, leer [el estado actual](docs/CURRENT-STATE.md), [el protocolo de continuidad](docs/continuity-protocol.md) y la última bitácora numerada. La continuidad documental no abre chats ni transfiere automáticamente el historial privado de ChatGPT.
