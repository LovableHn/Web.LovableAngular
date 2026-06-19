import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../core/environments/environment';
import { Zlo0001pValores1, Zlo0001pValores2, Zlo0001pValores3, Zlo0001pArea, Zlo0001pCia } from '../../../../../models/zlo0001p.models/zlo0001p.model';
import { Zlo0001pFilterPayload } from '../../../../../models/zlo0001p.models/FilterPayload.model';
import { ApiResponse } from '../../../../../models/api-response-models';

@Injectable({
  providedIn: 'root'
})
export class Zlo0001pService {

  constructor(private http: HttpClient) { }

  // Las areas vienen de /ZLO0016P/FindArea/?anoing=94&numemp=1950
  getAreas(anoing: number, numemp: number): Observable<ApiResponse<Zlo0001pArea[]>> {
    const params = new HttpParams().set('anoing', anoing).set('numemp', numemp);
    return this.http.get<ApiResponse<Zlo0001pArea[]>>(`${environment.apiPHPUrl}/ZLO0016P/FindArea/`, { params });
  }

  // Las compañias vienen de /Access/GetCia/
  getCompanias(anoing: number, numemp: number): Observable<ApiResponse<Zlo0001pCia[]>> {
    const params = new HttpParams().set('anoing', anoing).set('numemp', numemp);
    return this.http.get<ApiResponse<Zlo0001pCia[]>>(`${environment.apiPHPUrl}/Access/GetCia/`, { params });
  }

  listValores1(payload: Zlo0001pFilterPayload): Observable<ApiResponse<Zlo0001pValores1[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<Zlo0001pValores1[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListValores1/`, { params });
  }

  listValores2(payload: Zlo0001pFilterPayload): Observable<ApiResponse<Zlo0001pValores2[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<Zlo0001pValores2[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListValores2/`, { params });
  }

  listValores3(payload: Zlo0001pFilterPayload): Observable<ApiResponse<Zlo0001pValores3[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<Zlo0001pValores3[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListValores3/`, { params });
  }

  // --- Endpoints de Unidades ---
  listUnidades1(payload: Zlo0001pFilterPayload): Observable<ApiResponse<any[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<any[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListUnidades1/`, { params });
  }

  listUnidades2(payload: Zlo0001pFilterPayload): Observable<ApiResponse<any[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<any[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListUnidades2/`, { params });
  }

  listUnidades3(payload: Zlo0001pFilterPayload): Observable<ApiResponse<any[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<any[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListUnidades3/`, { params });
  }

  // --- Endpoints de Transacciones ---
  listTransacciones1(payload: Zlo0001pFilterPayload): Observable<ApiResponse<any[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<any[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListTransacciones1/`, { params });
  }

  listTransacciones2(payload: Zlo0001pFilterPayload): Observable<ApiResponse<any[]>> {
    const params = new HttpParams({ fromObject: payload as any });
    return this.http.get<ApiResponse<any[]>>(`${environment.apiPHPUrl}/ZLO0001P/ListTransacciones2/`, { params });
  }

  exportToExcelBackground(query: string, fileName: string): Observable<any> {
    return this.http.post<any>(`${environment.apiPHPUrl}/ZLO0001P/ExportExcel/`, { query, fileName });
  }
}
