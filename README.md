# Task Management API

Sistema de gestión de tareas con backend REST desarrollado en **TypeScript** con **Node.js**, **Express** y **SQLite**.

## Características

✓ API REST completa para operaciones CRUD
✓ Métodos asincronos con Async/Await
✓ Arquitectura MVC con principios SOLID
✓ Base de datos SQLite
✓ TypeScript con tipado fuerte
✓ Validación de entrada
✓ Manejo de errores robusto
✓ Logging de peticiones

## Estructura del Proyecto

```
src/
├── models/           # Modelos y interfaces de datos
│   └── Task.ts       # Modelo de tarea
├── services/         # Servicios y lógica de negocio
│   └── DatabaseService.ts
├── controllers/      # Controladores (lógica de manejo de peticiones)
│   └── TaskController.ts
├── routes/          # Definición de rutas
│   └── taskRoutes.ts
└── app.ts           # Servidor principal
```

## Requisitos Previos

- Node.js 16+ y npm/yarn
- TypeScript

## Instalación

1. Instalar dependencias:
```bash
npm install
```

## Desarrollo

Ejecutar en modo desarrollo (con recarga automática):
```bash
npm run dev
```

## Compilación

Compilar TypeScript a JavaScript:
```bash
npm run build
```

Ejecutar la versión compilada:
```bash
npm start
```

## API Endpoints

### Base URL
```
http://localhost:3000/api/tasks
```

### 1. Crear una Tarea
**POST** `/tasks`

Request:
```json
{
  "titulo": "Mi primera tarea",
  "descripcion": "Descripción detallada de la tarea"
}
```

Response (201 Created):
```json
{
  "mensaje": "Tarea creada exitosamente",
  "tarea": {
    "id": "uuid-aqui",
    "titulo": "Mi primera tarea",
    "descripcion": "Descripción detallada de la tarea",
    "estado": "pendiente",
    "fechaCreacion": "2024-11-20T10:30:00.000Z",
    "fechaActualizacion": "2024-11-20T10:30:00.000Z"
  }
}
```

### 2. Obtener Todas las Tareas
**GET** `/tasks`

Response (200 OK):
```json
{
  "total": 2,
  "tareas": [
    {
      "id": "uuid-1",
      "titulo": "Tarea 1",
      "descripcion": "Descripción 1",
      "estado": "pendiente",
      "fechaCreacion": "2024-11-20T10:30:00.000Z",
      "fechaActualizacion": "2024-11-20T10:30:00.000Z"
    },
    {
      "id": "uuid-2",
      "titulo": "Tarea 2",
      "descripcion": "Descripción 2",
      "estado": "completada",
      "fechaCreacion": "2024-11-20T10:35:00.000Z",
      "fechaActualizacion": "2024-11-20T10:40:00.000Z"
    }
  ]
}
```

### 3. Obtener una Tarea por ID
**GET** `/tasks/:id`

Response (200 OK):
```json
{
  "tarea": {
    "id": "uuid-1",
    "titulo": "Tarea 1",
    "descripcion": "Descripción 1",
    "estado": "pendiente",
    "fechaCreacion": "2024-11-20T10:30:00.000Z",
    "fechaActualizacion": "2024-11-20T10:30:00.000Z"
  }
}
```

### 4. Actualizar Estado de una Tarea
**PUT** `/tasks/:id`

Request:
```json
{
  "estado": "en progreso"
}
```

Estados válidos: `pendiente`, `en progreso`, `completada`

Response (200 OK):
```json
{
  "mensaje": "Tarea actualizada exitosamente",
  "tarea": {
    "id": "uuid-1",
    "titulo": "Tarea 1",
    "descripcion": "Descripción 1",
    "estado": "en progreso",
    "fechaCreacion": "2024-11-20T10:30:00.000Z",
    "fechaActualizacion": "2024-11-20T10:45:00.000Z"
  }
}
```

### 5. Eliminar una Tarea
**DELETE** `/tasks/:id`

Response (200 OK):
```json
{
  "mensaje": "Tarea eliminada exitosamente"
}
```

### Health Check
**GET** `/health`

Response (200 OK):
```json
{
  "status": "OK",
  "message": "Servidor activo"
}
```

## Códigos de Respuesta HTTP

| Código | Descripción |
|--------|-------------|
| 200 | Operación exitosa |
| 201 | Recurso creado exitosamente |
| 400 | Solicitud inválida |
| 404 | Recurso no encontrado |
| 500 | Error interno del servidor |

## Conceptos Implementados

### TypeScript
- Tipado fuerte en todas las clases y funciones
- Interfaces para contratos de datos
- Genéricos donde aplica

### Async/Await y Promesas
- Todos los métodos de negocio son asincronos
- Manejo de errores con try/catch
- Promesas envueltas en async/await

### Arquitectura MVC
- **Models**: Definen la estructura de datos (`Task.ts`)
- **Controllers**: Manejan la lógica de peticiones (`TaskController.ts`)
- **Services**: Encapsulan la lógica de negocio y base de datos (`DatabaseService.ts`)
- **Routes**: Definen los endpoints (`taskRoutes.ts`)

### Principios SOLID
- **Single Responsibility**: Cada clase tiene una única responsabilidad
  - `DatabaseService`: Solo gestiona la BD
  - `TaskController`: Solo maneja peticiones HTTP
  - `Task`: Solo representa una tarea
- **Dependency Injection**: El controlador recibe el servicio como parámetro

### API REST
- Métodos HTTP apropiados (GET, POST, PUT, DELETE)
- Códigos de estado HTTP correctos
- URLs semánticas basadas en recursos

### SQLite
- Base de datos ligera para desarrollo
- Tabla 'tareas' con campos apropiados
- Queries parametrizadas para prevenir SQL injection

## Ejemplos de Uso

### Crear una tarea
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Aprender TypeScript","descripcion":"Estudiar conceptos avanzados"}'
```

### Obtener todas las tareas
```bash
curl http://localhost:3000/api/tasks
```

### Actualizar estado
```bash
curl -X PUT http://localhost:3000/api/tasks/[ID] \
  -H "Content-Type: application/json" \
  -d '{"estado":"completada"}'
```

### Eliminar tarea
```bash
curl -X DELETE http://localhost:3000/api/tasks/[ID]
```

## Notas de Implementación

- En memoria: La BD usa `:memory:` para MVP. Para persistencia, cambiar a `'tasks.db'` en `app.ts`
- Graceful Shutdown: El servidor cierra conexiones correctamente ante SIGTERM/SIGINT
- Validación: Se valida entrada en controladores
- Timestamps: Cada tarea mantiene fechas de creación y actualización automáticas

## Licencia

MIT
