import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../core/environments/environment";
import { ApiResponse } from "../../../models/api-response-models";
@Injectable({
    providedIn: 'root'
})

export class ClientesService {

    private http = inject(HttpClient);

    getClientes(pais?: string, codcli?: string | number): Observable<ApiResponse<any[]>> {
        let apiURLClientes = `${environment.apiUrl}/clientes?pais=${pais}`;
        if (codcli) {
            apiURLClientes += `&codcli=${codcli}`;
        }
        return this.http.get(apiURLClientes, {
            responseType: 'json'
        }) as Observable<ApiResponse<any[]>>;
    }

    getClientesAgrupados(): Observable<ApiResponse<any[]>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/agrupados`;
        return this.http.get<ApiResponse<any[]>>(apiURLClientes);
    }
    getClientesRepetidos(codcli: string): Observable<ApiResponse<any[]>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/repetidos/${codcli}`;
        return this.http.get<ApiResponse<any[]>>(apiURLClientes);
    }
    getMaxId(): Observable<ApiResponse<any>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/max-codcli`;
        return this.http.get<ApiResponse<any>>(apiURLClientes);
    }
}