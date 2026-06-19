import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../core/environments/environment";
import { ApiResponse } from "../../../models/api-response-models";

@Injectable({
    providedIn: 'root'
})
export class OrdenesService {
    private http = inject(HttpClient);

    getOrdenesEnLinea(pais: string): Observable<ApiResponse<any[]>> {
        const url = `${environment.apiUrl}/ordenes/linea?pais=${pais}`;
        return this.http.get(url, {
            responseType: 'json'
        }) as Observable<ApiResponse<any[]>>;
    }
}
