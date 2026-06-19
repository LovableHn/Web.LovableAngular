import { Prioridad } from "../prioridad.model";
import { Estado } from "../estado.model";
import { TareaPlaneacion } from "./TareaPlaneacion.model";
export interface Planeacion {
  proyectoId: string;
  nombre: string;
  descripcion: string;
  prioridad: Prioridad;
  fechaInicio: string;
  fechaFinEstimada: string;
  fechaFin: string;
  usuarioAsignado: string;
  usuarioGrabacion: string;
  fechaGrabacion: string;
  horaGrabacion: string;
  estado: Estado;
  tareas?: TareaPlaneacion[];
}
