/**
 * Controlador de Tareas
 * Responsable de manejar la lógica de negocio para tareas
 * Principio: Single Responsibility
 */

import { Request, Response } from 'express';
import { DatabaseService } from '../services/DatabaseService';

export class TaskController {
  private dbService: DatabaseService;

  constructor(dbService: DatabaseService) {
    this.dbService = dbService;
  }

  /**
   * Crea una nueva tarea
   * POST /tasks
   */
  async createTask(req: Request, res: Response): Promise<void> {
    try {
      const { titulo, descripcion } = req.body;

      // Validación de entrada
      if (!titulo || !descripcion) {
        res.status(400).json({
          error: 'El título y la descripción son requeridos',
        });
        return;
      }

      const task = await this.dbService.createTask(titulo, descripcion);
      res.status(201).json({
        mensaje: 'Tarea creada exitosamente',
        tarea: task,
      });
    } catch (error) {
      res.status(500).json({
        error: 'Error al crear la tarea',
        detalles: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  }

  /**
   * Obtiene todas las tareas
   * GET /tasks
   */
  async getAllTasks(req: Request, res: Response): Promise<void> {
    try {
      const tasks = await this.dbService.getAllTasks();
      res.status(200).json({
        total: tasks.length,
        tareas: tasks,
      });
    } catch (error) {
      res.status(500).json({
        error: 'Error al obtener las tareas',
        detalles: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  }

  /**
   * Obtiene una tarea específica por ID
   * GET /tasks/:id
   */
  async getTaskById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const task = await this.dbService.getTaskById(id);

      if (!task) {
        res.status(404).json({
          error: 'Tarea no encontrada',
        });
        return;
      }

      res.status(200).json({
        tarea: task,
      });
    } catch (error) {
      res.status(500).json({
        error: 'Error al obtener la tarea',
        detalles: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  }

  /**
   * Actualiza el estado de una tarea
   * PUT /tasks/:id
   */
  async updateTaskStatus(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { estado } = req.body;

      // Validación de entrada
      const estadosValidos = ['pendiente', 'en progreso', 'completada'];
      if (!estado || !estadosValidos.includes(estado)) {
        res.status(400).json({
          error: `Estado inválido. Debe ser uno de: ${estadosValidos.join(', ')}`,
        });
        return;
      }

      const task = await this.dbService.updateTaskStatus(id, estado);

      if (!task) {
        res.status(404).json({
          error: 'Tarea no encontrada',
        });
        return;
      }

      res.status(200).json({
        mensaje: 'Tarea actualizada exitosamente',
        tarea: task,
      });
    } catch (error) {
      res.status(500).json({
        error: 'Error al actualizar la tarea',
        detalles: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  }

  /**
   * Elimina una tarea
   * DELETE /tasks/:id
   */
  async deleteTask(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const eliminada = await this.dbService.deleteTask(id);

      if (!eliminada) {
        res.status(404).json({
          error: 'Tarea no encontrada',
        });
        return;
      }

      res.status(200).json({
        mensaje: 'Tarea eliminada exitosamente',
      });
    } catch (error) {
      res.status(500).json({
        error: 'Error al eliminar la tarea',
        detalles: error instanceof Error ? error.message : 'Error desconocido',
      });
    }
  }
}
