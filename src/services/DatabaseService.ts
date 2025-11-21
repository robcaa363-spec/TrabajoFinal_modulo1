/**
 * Servicio de Base de Datos
 * Responsable de todas las operaciones CRUD con SQLite
 * Principio: Single Responsibility
 */

import sqlite3 from 'sqlite3';
import { Task, ITask } from '../models/Task';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

export class DatabaseService {
  private db: sqlite3.Database;
  private dbPath: string;

  constructor(dbPath: string = ':memory:') {
    this.dbPath = dbPath;
    this.db = new sqlite3.Database(this.dbPath, (err) => {
      if (err) {
        console.error('Error al conectar a la base de datos:', err.message);
      } else {
        console.log('Base de datos conectada exitosamente');
      }
    });
  }

  /**
   * Inicializa la base de datos creando la tabla de tareas
   * @returns Promise que se resuelve cuando se crea la tabla
   */
  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.run(
        `
        CREATE TABLE IF NOT EXISTS tareas (
          id TEXT PRIMARY KEY,
          titulo TEXT NOT NULL,
          descripcion TEXT NOT NULL,
          estado TEXT NOT NULL DEFAULT 'pendiente',
          fechaCreacion TEXT NOT NULL,
          fechaActualizacion TEXT NOT NULL
        )
        `,
        (err) => {
          if (err) {
            reject(err);
          } else {
            console.log('Tabla de tareas creada o ya existente');
            resolve();
          }
        }
      );
    });
  }

  /**
   * Crea una nueva tarea
   * @param titulo Título de la tarea
   * @param descripcion Descripción de la tarea
   * @returns Promise con la tarea creada
   */
  async createTask(titulo: string, descripcion: string): Promise<Task> {
    return new Promise((resolve, reject) => {
      const id = uuidv4();
      const estado = 'pendiente';
      const fechaCreacion = new Date().toISOString();
      const fechaActualizacion = new Date().toISOString();

      this.db.run(
        `
        INSERT INTO tareas (id, titulo, descripcion, estado, fechaCreacion, fechaActualizacion)
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [id, titulo, descripcion, estado, fechaCreacion, fechaActualizacion],
        function (err) {
          if (err) {
            reject(err);
          } else {
            const task = new Task(
              id,
              titulo,
              descripcion,
              estado as 'pendiente' | 'en progreso' | 'completada',
              new Date(fechaCreacion),
              new Date(fechaActualizacion)
            );
            resolve(task);
          }
        }
      );
    });
  }

  /**
   * Obtiene todas las tareas
   * @returns Promise con array de todas las tareas
   */
  async getAllTasks(): Promise<Task[]> {
    return new Promise((resolve, reject) => {
      this.db.all(
        `SELECT * FROM tareas ORDER BY fechaCreacion DESC`,
        (err, rows: any[]) => {
          if (err) {
            reject(err);
          } else {
            const tasks = rows.map(
              (row) =>
                new Task(
                  row.id,
                  row.titulo,
                  row.descripcion,
                  row.estado,
                  new Date(row.fechaCreacion),
                  new Date(row.fechaActualizacion)
                )
            );
            resolve(tasks);
          }
        }
      );
    });
  }

  /**
   * Obtiene una tarea por su ID
   * @param id ID de la tarea
   * @returns Promise con la tarea o null si no existe
   */
  async getTaskById(id: string): Promise<Task | null> {
    return new Promise((resolve, reject) => {
      this.db.get(
        `SELECT * FROM tareas WHERE id = ?`,
        [id],
        (err, row: any) => {
          if (err) {
            reject(err);
          } else if (!row) {
            resolve(null);
          } else {
            const task = new Task(
              row.id,
              row.titulo,
              row.descripcion,
              row.estado,
              new Date(row.fechaCreacion),
              new Date(row.fechaActualizacion)
            );
            resolve(task);
          }
        }
      );
    });
  }

  /**
   * Actualiza el estado de una tarea
   * @param id ID de la tarea
   * @param nuevoEstado Nuevo estado de la tarea
   * @returns Promise con la tarea actualizada o null si no existe
   */
  async updateTaskStatus(
    id: string,
    nuevoEstado: 'pendiente' | 'en progreso' | 'completada'
  ): Promise<Task | null> {
    return new Promise((resolve, reject) => {
      const fechaActualizacion = new Date().toISOString();

      this.db.run(
        `UPDATE tareas SET estado = ?, fechaActualizacion = ? WHERE id = ?`,
        [nuevoEstado, fechaActualizacion, id],
        function (err) {
          if (err) {
            reject(err);
          } else if (this.changes === 0) {
            resolve(null);
          } else {
            // Recuperar la tarea actualizada
            this.db.get(
              `SELECT * FROM tareas WHERE id = ?`,
              [id],
              (err, row: any) => {
                if (err) {
                  reject(err);
                } else {
                  const task = new Task(
                    row.id,
                    row.titulo,
                    row.descripcion,
                    row.estado,
                    new Date(row.fechaCreacion),
                    new Date(row.fechaActualizacion)
                  );
                  resolve(task);
                }
              }
            );
          }
        }
      );
    });
  }

  /**
   * Elimina una tarea
   * @param id ID de la tarea a eliminar
   * @returns Promise que se resuelve a true si se eliminó, false si no existe
   */
  async deleteTask(id: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.db.run(`DELETE FROM tareas WHERE id = ?`, [id], function (err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.changes > 0);
        }
      });
    });
  }

  /**
   * Cierra la conexión con la base de datos
   * @returns Promise que se resuelve cuando se cierra la conexión
   */
  async close(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.close((err) => {
        if (err) {
          reject(err);
        } else {
          console.log('Conexión a base de datos cerrada');
          resolve();
        }
      });
    });
  }
}
