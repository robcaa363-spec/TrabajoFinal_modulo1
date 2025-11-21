# INSTRUCCIONES DE INSTALACIÓN Y EJECUCIÓN

## Requisitos Previos

1. **Node.js** (versión 16 o superior)
   - Descargar desde: https://nodejs.org/
   - Verificar: `node --version`

2. **npm** (viene con Node.js)
   - Verificar: `npm --version`

3. **Git** (opcional, para control de versiones)
   - Descargar desde: https://git-scm.com/

4. **Editor de Código** (Visual Studio Code recomendado)
   - Descargar desde: https://code.visualstudio.com/

## Paso 1: Preparar el Ambiente

### 1.1 Ubicación del Proyecto
```powershell
cd "d:\Cursos\Diplomado en Desarrollo Web en FullStack\Modulo 1 Arquitectura Web y JavaScript Avanzando\trabFinal"
```

### 1.2 Copiar Archivo de Configuración
```powershell
# Copiar .env.example a .env
Copy-Item .env.example .env

# O crear manualmente .env con el contenido de .env.example
```

## Paso 2: Instalar Dependencias

```powershell
npm install
```

Esto instalará:
- `express` - Framework web
- `sqlite3` - Base de datos
- `uuid` - Generador de IDs únicos
- `@types/express` - Tipos de TypeScript
- `@types/node` - Tipos de Node.js
- `typescript` - Compilador TypeScript
- `ts-node` - Ejecutor de TypeScript directo

## Paso 3: Ejecutar el Servidor

### Opción A: Modo Desarrollo (Recomendado para Desarrollo)
```powershell
npm run dev
```

Esto ejecutará:
- La aplicación en TypeScript directamente con `ts-node`
- Recargar automático si cambias archivos (requiere instalar `nodemon`)

### Opción B: Compilar y Ejecutar Versión Producción
```powershell
# Compilar TypeScript a JavaScript
npm run build

# Ejecutar versión compilada
npm start
```

### Salida Esperada:
```
✓ Servidor ejecutándose en http://localhost:3000
✓ API de tareas disponible en http://localhost:3000/api/tasks
✓ Health check disponible en http://localhost:3000/health
```

## Paso 4: Probar la API

### Opción 1: Usando curl en PowerShell

#### Crear una tarea:
```powershell
$body = @{
    titulo = "Mi primera tarea"
    descripcion = "Descripción de prueba"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/tasks" `
    -Method POST `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

#### Obtener todas las tareas:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/tasks" `
    -Method GET
```

#### Health check:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/health" `
    -Method GET
```

### Opción 2: Usando Postman

1. Descargar Postman: https://www.postman.com/downloads/
2. Crear nueva colección
3. Agregar peticiones usando los ejemplos en `requests.http`

### Opción 3: Usando VS Code REST Client Extension

1. Instalar extensión: "REST Client" (Huachao Mao)
2. Abrir archivo `requests.http`
3. Hacer clic en "Send Request" sobre cada petición

### Opción 4: Usando curl desde línea de comandos

```bash
# Crear tarea
curl -X POST http://localhost:3000/api/tasks ^
  -H "Content-Type: application/json" ^
  -d "{\"titulo\":\"Test\",\"descripcion\":\"Testing\"}"

# Obtener tareas
curl http://localhost:3000/api/tasks

# Health check
curl http://localhost:3000/health
```

## Paso 5: Detener el Servidor

En PowerShell:
```powershell
# Presionar Ctrl + C
# O escribir el comando:
Stop-Process -Name node -Force
```

## Troubleshooting

### Error: "Cannot find module 'express'"
```powershell
# Solución: Las dependencias no se instalaron correctamente
npm install

# Si sigue fallando, borrar node_modules y reinstalar
Remove-Item node_modules -Recurse -Force
npm install
```

### Error: "Port 3000 already in use"
```powershell
# Cambiar puerto en app.ts o variable de ambiente
$env:PORT = 3001
npm run dev
```

### Error de TypeScript
```powershell
# Asegurar que TypeScript está instalado globalmente (opcional)
npm install -g typescript

# O usar npx para ejecutar
npx tsc --version
```

### Errores de módulos en Windows
```powershell
# En PowerShell, podría necesitar cambiar política de ejecución
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Estructura de Archivos Generada

```
trabFinal/
├── src/                          # Código fuente TypeScript
│   ├── models/
│   │   └── Task.ts              # Modelo de tarea
│   ├── services/
│   │   └── DatabaseService.ts   # Servicio de base de datos
│   ├── controllers/
│   │   └── TaskController.ts    # Controlador de tareas
│   ├── routes/
│   │   └── taskRoutes.ts        # Rutas API
│   └── app.ts                    # Servidor principal
├── dist/                         # JavaScript compilado (generado con npm run build)
├── node_modules/                 # Dependencias instaladas
├── package.json                  # Configuración del proyecto
├── tsconfig.json                 # Configuración de TypeScript
├── .env.example                  # Ejemplo de variables de ambiente
├── .gitignore                    # Archivos ignorados por git
├── README.md                     # Documentación del proyecto
├── ARQUITECTURA.md               # Documentación técnica
├── INSTALACION.md                # Este archivo
└── requests.http                 # Ejemplos de peticiones HTTP
```

## Próximos Pasos

### Para Desarrollo:
1. Estudiar el código en `src/`
2. Leer `README.md` y `ARQUITECTURA.md`
3. Hacer cambios y ejecutar pruebas

### Para Producción:
1. Cambiar `DATABASE_PATH` en `.env` a `'tasks.db'` para persistencia
2. Compilar: `npm run build`
3. Ejecutar: `npm start`
4. Considerar usar PM2 para gestionar procesos

### Para Pruebas Automatizadas:
1. Instalar Jest: `npm install --save-dev jest @types/jest ts-jest`
2. Crear carpeta `test/`
3. Escribir tests

## Extensiones Recomendadas para VS Code

1. **REST Client** - Para probar API
2. **Thunder Client** - Alternativa a Postman
3. **TypeScript Vue Plugin** - Si usas Vue
4. **SQLite3 Editor** - Para inspeccionar BD
5. **Prettier** - Formateador de código
6. **ESLint** - Linter

## Comandos Útiles

```powershell
# Limpiar y reinstalar dependencias
npm ci

# Ver qué versiones de paquetes se instalaron
npm list

# Verificar vulnerabilidades de seguridad
npm audit

# Instalar paquete nuevo
npm install nombre-paquete

# Instalar paquete de desarrollo
npm install --save-dev nombre-paquete

# Ejecutar un script personalizado
npm run nombre-script
```

## Documentación Adicional

- TypeScript: https://www.typescriptlang.org/
- Express: https://expressjs.com/
- SQLite: https://www.sqlite.org/
- Node.js: https://nodejs.org/docs/

## Soporte

Si tienes problemas:

1. Verificar Node.js esté instalado: `node --version`
2. Verificar npm esté actualizado: `npm --version`
3. Limpiar y reinstalar: `npm ci`
4. Revisar logs de error en consola
5. Consultar documentación en `README.md` y `ARQUITECTURA.md`

---

**Última actualización**: Noviembre 20, 2024
