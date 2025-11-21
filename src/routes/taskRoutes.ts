/**
 * Rutas de Tareas
 * Define los endpoints REST para las operaciones CRUD
 */

import { Router } from 'express';
import { TaskController } from '../controllers/TaskController';
import { DatabaseService } from '../services/DatabaseService';

const router = Router();

/**
 * Inyección de dependencias
 * El controlador recibe el servicio de base de datos
 */
export function createTaskRoutes(dbService: DatabaseService): Router {
  const taskController = new TaskController(dbService);

  /**
   * POST /tasks
   * Crear una nueva tarea
   * Body: { titulo: string, descripcion: string }
   */
  router.post('/', (req, res) => taskController.createTask(req, res));

  /**
   * GET /tasks
   * Obtener todas las tareas
   */
  router.get('/', (req, res) => taskController.getAllTasks(req, res));

  /**
   * GET /tasks/:id
   * Obtener una tarea específica por ID
   */
  router.get('/:id', (req, res) => taskController.getTaskById(req, res));

  /**
   * PUT /tasks/:id
   * Actualizar el estado de una tarea
   * Body: { estado: 'pendiente' | 'en progreso' | 'completada' }
   */
  router.put('/:id', (req, res) => taskController.updateTaskStatus(req, res));

  /**
   * DELETE /tasks/:id
   * Eliminar una tarea
   */
  router.delete('/:id', (req, res) => taskController.deleteTask(req, res));

  return router;
}

export default router;
