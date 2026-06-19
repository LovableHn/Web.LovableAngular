import { Prioridad } from "../prioridad.model";
export interface TareaPlaneacion {
    tareaId: string;
    proyectoId: string;
    nombreTarea: string;
    descripcion: string;
    prioridad: Prioridad;
    fechaInicio: string;
    fechaFinEstimada: string;
    fechaFin: number;
    porcentajeCompletado: number;
    usuarioGrabacion: string;
    fechaGrabacion: string;
    horaGrabacion: string;
    estado: boolean;
  }