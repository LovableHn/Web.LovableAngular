import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Estilo } from "../../../../../models/DB/estilo-model";
import { ApiResponse } from "../../../../../models/api-response-models";
import { FilterPayload } from "../../../../../models/zlo0013p.models/FilterPayload.model";
import { ListDetallesParams } from "../../../../../models/zlo0013p.models/DetallesPayload.model";

@Injectable({
    providedIn: 'root'
})

export class ZLO0013pService {

    private http = inject(HttpClient);

    findImagesByStyle(estilo: Estilo) {
        const apiURLImages = 'http://172.16.15.20/api.lovablehn/v1/postgre/imagesByStyle';
        const payload = { style: estilo.estilo, color: estilo.color };

        return this.http.post<ApiResponse<string[]>>(apiURLImages, payload)

    }

    list(payload: FilterPayload, searchVal: string = '0') {
        const url = `http://172.16.15.20/API.LovablePHP/ZLO0013P/List/?marca=${payload.marca.value}&plan=${payload.planificacionAgregada.value}&estado=${payload.analisisEstadistico.value}&btnor=${payload.direccion.value}&inventarios=${payload.tipoInventario.value}&clasificacion=${payload.clasificacion.value}&orden=${payload.ordenarPor.value}&filtro=${payload.filtrarPor.value}&repro=${payload.noReprogramable.value}&formato=${payload.formatoReporte.value}&searchVal=${searchVal}`;
        return this.http.get<ApiResponse<any[]>>(url)
    }

    listResumen(estilo: string, anio: string) {
        const url = `http://172.16.15.20/API.LovablePHP/ZLO0013P/ListResumen/?ano=${anio}&estilo=${estilo}`
        return this.http.get<ApiResponse<any[]>>(url)
    }
    listDetalles(payload: ListDetallesParams) {
        const url = `http://172.16.15.20/API.LovablePHP/ZLO0013P/ListDeta/?marca=${payload.Marca}&plan=${payload.Plan}&estado=${payload.Estado}&btnor=${payload.Btnor}&inventarios=${payload.Inventarios}&clasificacion=${payload.Clasificacion}&orden=${payload.Orden}&filtro=${payload.Filtro}&repro=${payload.Repro}&formato=${payload.Formato}&searchVal=${payload.SearchVal}&ano=${payload.Anoactual}`
        //const url = "http://172.16.15.20:3000/api/zlo0013p/detalles"
        return this.http.get<ApiResponse<any[]>>(url)
        //return this.http.post<ApiResponse<any[]>>(url, payload)
    }

    listApartado(payload: any) {
        const url = "http://172.16.15.20/API.LovablePHP/ZLO0013P/CantidadApar";
        return this.http.post<ApiResponse<any[]>>(url, payload)
    }
}