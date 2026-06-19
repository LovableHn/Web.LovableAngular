import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ApiResponse } from "../../../../../models/api-response-models";
import { Planeacion } from "../../../../../models/zlo0064p.models/Planeacion.model";
import { TareaPlaneacion } from "../../../../../models/zlo0064p.models/TareaPlaneacion.model";

@Injectable({
  providedIn: 'root'
})
export class ZLO0064pService {
  private http = inject(HttpClient);

  getPlaneacion() {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/get`;
    return this.http.get<ApiResponse<Planeacion[]>>(url);
  }
  getUsuarios() {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/usuarios/administrador-casos`;
    return this.http.get<ApiResponse<any[]>>(url);
  }
  addPlaneacion(planeacion: Planeacion) {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/create`;
    return this.http.post<ApiResponse<Planeacion>>(url, planeacion);
  }

  updatePlaneacion(planeacion: Planeacion) {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/update/${planeacion.proyectoId}`;
    return this.http.put<ApiResponse<Planeacion>>(url, planeacion);
  }

  addTarea(tarea: TareaPlaneacion) {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/create/tarea/${tarea.proyectoId}`;
    return this.http.post<ApiResponse<TareaPlaneacion>>(url, tarea);
  }

  updateTarea(tarea: TareaPlaneacion) {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/update/tarea/${tarea.proyectoId}/${tarea.tareaId}`;
    return this.http.put<ApiResponse<TareaPlaneacion>>(url, tarea);
  }

  terminarTarea(tareaId: string) {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/terminar/tarea/${tareaId}`;
    return this.http.patch<ApiResponse<TareaPlaneacion>>(url, {});
  }
  finalizarPlaneacion(proyectoId: string) {
    const url = `https://portal.lovable.com.hn/lovableAdmin/api/zlo0064P/finalizar/planeacion/${proyectoId}`;
    return this.http.patch<ApiResponse<Planeacion>>(url, {});
  }
}

