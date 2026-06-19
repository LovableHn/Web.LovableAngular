import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable } from "rxjs";
import { ApiResponse } from "../../../models/api-response-models";
import { environment } from "../../../core/environments/environment";
@Injectable({
    providedIn: 'root'
  })

export class CompaniasService {

    private baseUrl = environment.apiUrl;
    private http = inject(HttpClient);

    getCompanias(includeInactive: boolean = true): Observable<ApiResponse<any[]>> {
        const apiURLCompanias = `${this.baseUrl}/companias`;
        const params = new HttpParams().set('includeInactive', includeInactive.toString());
        return this.http.get<ApiResponse<any[]>>(apiURLCompanias, { params });
    }
}