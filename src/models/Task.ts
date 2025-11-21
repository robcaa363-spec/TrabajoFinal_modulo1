/**
 * Modelo de Tarea
 * Representa una tarea en el sistema
 */

export interface ITask {
  id: string;
  titulo: string;
  descripcion: string;
  estado: 'pendiente' | 'en progreso' | 'completada';
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

/**
 * Clase Task
 * Implementa la interfaz ITask
 */
export class Task implements ITask {
  id: string;
  titulo: string;
  descripcion: string;
  estado: 'pendiente' | 'en progreso' | 'completada';
  fechaCreacion: Date;
  fechaActualizacion: Date;

  constructor(
    id: string,
    titulo: string,
    descripcion: string,
    estado: 'pendiente' | 'en progreso' | 'completada' = 'pendiente',
    fechaCreacion: Date = new Date(),
    fechaActualizacion: Date = new Date()
  ) {
    this.id = id;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado;
    this.fechaCreacion = fechaCreacion;
    this.fechaActualizacion = fechaActualizacion;
  }
}
