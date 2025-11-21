# Documentación Técnica - Task Management API

## 1. Arquitectura del Sistema

### Patrón MVC (Model-View-Controller)

La aplicación sigue el patrón MVC para separar responsabilidades:

```
REQUEST → ROUTE → CONTROLLER → SERVICE → DATABASE → SERVICE → CONTROLLER → RESPONSE
```

#### Componentes:

- **Routes** (`taskRoutes.ts`): Define los endpoints REST y enruta las peticiones
- **Controllers** (`TaskController.ts`): Maneja validación de entrada y orquesta llamadas al servicio
- **Services** (`DatabaseService.ts`): Encapsula la lógica de negocio y acceso a datos
- **Models** (`Task.ts`): Define la estructura de datos

## 2. Principios SOLID Aplicados

### S - Single Responsibility Principle
Cada clase tiene una única responsabilidad:
- `Task`: Representa una tarea
- `DatabaseService`: Gestiona acceso a base de datos
- `TaskController`: Maneja peticiones HTTP
- `taskRoutes`: Define rutas

### O - Open/Closed Principle
Las clases están abiertas a extensión pero cerradas a modificación:
- Se pueden agregar nuevos controladores sin modificar existentes
- Se pueden agregar nuevos servicios sin afectar los existentes

### L - Liskov Substitution Principle
La clase `Task` implementa la interfaz `ITask`, permitiendo que cualquier consumidor que espere `ITask` pueda recibir `Task`

### I - Interface Segregation Principle
Las interfaces son específicas y no fuerzan implementaciones innecesarias:
- `ITask` contiene solo propiedades de tarea

### D - Dependency Injection
El controlador recibe sus dependencias a través del constructor:
```typescript
constructor(dbService: DatabaseService) {
  this.dbService = dbService;
}
```

## 3. Flujo de una Petición

### Ejemplo: Crear Tarea

1. **Cliente envía POST a `/api/tasks`**
   ```json
   { "titulo": "...", "descripcion": "..." }
   ```

2. **Express enruta a `taskRoutes.ts`**
   - Llama a la función `createTask` del controlador

3. **TaskController.createTask()**
   - Valida que `titulo` y `descripcion` existan
   - Retorna 400 si hay error
   - Llama a `dbService.createTask()`

4. **DatabaseService.createTask()**
   - Genera UUID para la tarea
   - Obtiene timestamp actual
   - Inserta en SQLite de forma asincrónica

5. **Respuesta al Cliente**
   - Código 201 (Created)
   - JSON con la tarea creada

## 4. Tipado TypeScript

### Beneficios utilizados:

1. **Type Safety**: Evita errores en tiempo de ejecución
   ```typescript
   estado: 'pendiente' | 'en progreso' | 'completada'
   ```

2. **Interfaces**: Definen contratos
   ```typescript
   export interface ITask {
     id: string;
     titulo: string;
     // ...
   }
   ```

3. **Tipos Genéricos**: Express.Request<Params, Response, Body>

4. **Tipos de Utilidad**: Promise<Task>, Promise<void>

## 5. Asincronía con Async/Await

Todos los métodos que acceden a la BD son asincronos:

```typescript
async createTask(titulo: string, descripcion: string): Promise<Task> {
  return new Promise((resolve, reject) => {
    this.db.run(
      `INSERT INTO tareas (...)`,
      [...],
      (err) => {
        if (err) reject(err);
        else resolve(task);
      }
    );
  });
}
```

Ventajas:
- No bloquea el event loop
- Mejor manejo de errores con try/catch
- Código más legible que callbacks

## 6. API REST - Principios

### Métodos HTTP Utilizados:

| Método | Operación | Código |
|--------|-----------|--------|
| POST   | Create    | 201    |
| GET    | Read      | 200    |
| PUT    | Update    | 200    |
| DELETE | Delete    | 200    |

### Convenciones RESTful:

```
GET    /api/tasks          → Obtener todas
GET    /api/tasks/:id      → Obtener una
POST   /api/tasks          → Crear
PUT    /api/tasks/:id      → Actualizar
DELETE /api/tasks/:id      → Eliminar
```

### Respuestas Estándar:

**Éxito:**
```json
{ "mensaje": "...", "tarea": {...} }
```

**Error:**
```json
{ "error": "...", "detalles": "..." }
```

## 7. Base de Datos SQLite

### Tabla `tareas`:

```sql
CREATE TABLE tareas (
  id TEXT PRIMARY KEY,
  titulo TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'pendiente',
  fechaCreacion TEXT NOT NULL,
  fechaActualizacion TEXT NOT NULL
)
```

### Características:

- **Ligera**: No requiere servidor
- **Embebida**: Se incluye con SQLite3
- **Parametrizada**: Previene SQL injection
- **En Memoria**: Para MVP (puede cambiar a archivo)

## 8. Validación de Datos

### En TaskController:

1. **Validación de Campos Requeridos**
   ```typescript
   if (!titulo || !descripcion) {
     res.status(400).json({ error: "..." });
   }
   ```

2. **Validación de Estados**
   ```typescript
   const estadosValidos = ['pendiente', 'en progreso', 'completada'];
   if (!estadosValidos.includes(estado)) {
     res.status(400).json({ error: "..." });
   }
   ```

## 9. Manejo de Errores

### Capas de Manejo:

1. **Controllers**: Try/catch para errores de negocio
2. **Routes**: Validación de entrada
3. **App**: Middleware de error global

```typescript
app.use((err: Error, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Error interno' });
});
```

## 10. Configuración de TypeScript

### Opciones Clave:

```json
{
  "target": "ES2020",           // Usar características modernas
  "module": "commonjs",          // Módulos CommonJS
  "strict": true,                // Modo estricto
  "esModuleInterop": true,       // Interoperabilidad
  "outDir": "./dist",            // Directorio de salida
  "rootDir": "./src"             // Directorio raíz
}
```

## 11. Estructura de Carpetas - Escalabilidad

Para crecer el proyecto:

```
src/
├── models/
│   ├── Task.ts
│   ├── User.ts (futura)
│   └── Comment.ts (futura)
├── services/
│   ├── DatabaseService.ts
│   ├── AuthService.ts (futura)
│   └── ValidationService.ts
├── controllers/
│   ├── TaskController.ts
│   ├── UserController.ts (futura)
│   └── base/
│       └── BaseController.ts
├── routes/
│   ├── taskRoutes.ts
│   ├── userRoutes.ts (futura)
│   └── index.ts
├── middleware/
│   ├── authMiddleware.ts (futura)
│   └── errorMiddleware.ts
├── config/
│   ├── database.ts
│   └── constants.ts
└── app.ts
```

## 12. Variables de Ambiente

Se pueden usar en `.env`:

```env
PORT=3000
NODE_ENV=development
DATABASE_PATH=tasks.db
```

Y accederlas con:
```typescript
const port = process.env.PORT || 3000;
```

## 13. Ciclo de Vida de la Aplicación

```
1. npm run dev / npm start
   ↓
2. Cargar .env (si existe)
   ↓
3. Crear instancia de DatabaseService
   ↓
4. Inicializar tabla en SQLite (initialize)
   ↓
5. Configurar middleware de Express
   ↓
6. Registrar rutas
   ↓
7. Escuchar peticiones en puerto (3000)
   ↓
8. Aguardar SIGTERM/SIGINT para shutdown graceful
```

## 14. Testing (Estructura para Futuros Tests)

Propuesta para agregar pruebas:

```
test/
├── unit/
│   ├── models/
│   │   └── task.test.ts
│   └── services/
│       └── database.test.ts
├── integration/
│   ├── routes/
│   │   └── tasks.test.ts
│   └── controllers/
│       └── taskController.test.ts
└── fixtures/
    └── testData.ts
```

Con framework como Jest o Mocha.

## 15. Performance y Optimizaciones

### Implementadas:

- ✓ Métodos asincronos (no bloquean)
- ✓ Queries parametrizadas (seguridad)
- ✓ Índice implícito en PRIMARY KEY (rapidez)

### Posibles Mejoras Futuras:

- Caché (Redis)
- Paginación en GET /tasks
- Índices adicionales
- Connection pooling (si fuera PostgreSQL)
- Compresión de respuestas (gzip)

---

**Última actualización**: Noviembre 20, 2024
