# Ejecución local y privacidad

Elfuturo está pensado para ejecutarse en la PC del usuario. Esta etapa agrega una API local y una base SQLite para registrar tareas.

## Datos privados
- La base se crea en `.local/elfuturo.sqlite3` por defecto.
- `.local/`, archivos SQLite y variables de entorno están excluidos de Git.
- Para cambiar la ubicación, definir `ELFUTURO_DATA_DIR` antes de iniciar la aplicación.
- No introducir claves API, contraseñas ni información sensible en issues, commits o archivos versionados.

## API local
Con la aplicación iniciada en `http://localhost:3000`:

- `GET /api/health`: estado del servidor local.
- `GET /api/tasks`: lista tareas guardadas localmente.
- `POST /api/tasks`: crea una tarea. JSON: `{ "title": "Investigar inflación", "assignee": "Nicolas", "priority": "high" }`.
- `PATCH /api/tasks/{id}`: cambia estado. JSON: `{ "status": "in_progress" }`.

Estados: `pending`, `in_progress`, `done`, `blocked`.
Responsables: Julito, Roberto, Nicolas, Brea, Nancy, Hugo, Naza, Sol y Gonza.

## Límite de esta etapa
Esto es persistencia local y gestión básica de tareas; todavía no son agentes autónomos, no recopila noticias ni ejecuta ciclos de 30 minutos. Antes de habilitar conectores externos se deberán definir fuentes permitidas, límites de privacidad y controles de ejecución.
