/**
 * Servidor Principal
 * Configuración de Express y punto de entrada de la aplicación
 */

import express, { Express } from 'express';
import { DatabaseService } from './services/DatabaseService';
import { createTaskRoutes } from './routes/taskRoutes';
import path from 'path';

const app: Express = express();
const PORT = process.env.PORT || 3000;

/**
 * Middleware
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Middleware para logging de peticiones
 */
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

/**
 * Inicialización de la aplicación
 */
async function initializeApp(): Promise<void> {
  try {
    // Crear instancia del servicio de base de datos
    // En memoria para MVP, puede cambiarse a 'tasks.db' para persistencia
    const dbService = new DatabaseService(':memory:');

    // Inicializar la base de datos
    await dbService.initialize();

    /**
     * Rutas
     */
    // Health check
    app.get('/health', (req, res) => {
      res.status(200).json({ status: 'OK', message: 'Servidor activo' });
    });

    // API de tareas
    app.use('/api/tasks', createTaskRoutes(dbService));

    /**
     * Manejo de rutas no encontradas (404)
     */
    app.use((req, res) => {
      res.status(404).json({
        error: 'Ruta no encontrada',
        path: req.path,
      });
    });

    /**
     * Manejo de errores global
     */
    app.use(
      (
        err: Error,
        req: express.Request,
        res: express.Response,
        next: express.NextFunction
      ) => {
        console.error('Error:', err.message);
        res.status(500).json({
          error: 'Error interno del servidor',
          message: err.message,
        });
      }
    );

    /**
     * Iniciar servidor
     */
    app.listen(PORT, () => {
      console.log(`✓ Servidor ejecutándose en http://localhost:${PORT}`);
      console.log(`✓ API de tareas disponible en http://localhost:${PORT}/api/tasks`);
      console.log(`✓ Health check disponible en http://localhost:${PORT}/health`);
    });

    /**
     * Graceful shutdown
     */
    process.on('SIGTERM', async () => {
      console.log('SIGTERM recibido, cerrando gracefully...');
      await dbService.close();
      process.exit(0);
    });

    process.on('SIGINT', async () => {
      console.log('SIGINT recibido, cerrando gracefully...');
      await dbService.close();
      process.exit(0);
    });
  } catch (error) {
    console.error('Error al inicializar la aplicación:', error);
    process.exit(1);
  }
}

// Ejecutar la aplicación
initializeApp();

export default app;
