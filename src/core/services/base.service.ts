import { HttpClient } from '@angular/common/http';
import { environment } from "../../core/environments/environment";

import { Observable } from 'rxjs';
import { ApiResponse } from '../../models/api-response-models';

export abstract class BaseService {

  protected baseUrl: string;

  constructor(
    protected http: HttpClient,
    endpoint: string
  ) {
    this.baseUrl = `${environment.apiUrl}/${endpoint}`;
  }

  get<T>(url?: string): Observable<ApiResponse<T[]>> {
    const fullUrl = url ? `${this.baseUrl}/${url}` : this.baseUrl;
    return this.http.get<ApiResponse<T[]>>(fullUrl);
  }
  post<T>(data: T,url?: string): Observable<ApiResponse<T>> {
    const fullUrl = url ? `${this.baseUrl}/${url}` : this.baseUrl;
    return this.http.post<ApiResponse<T>>(fullUrl, data);
  }
  put<T>(data: T,url?: string): Observable<ApiResponse<T>> {
    const fullUrl = url ? `${this.baseUrl}/${url}` : this.baseUrl;
    return this.http.put<ApiResponse<T>>(fullUrl, data);
  }
  delete(url?: string): Observable<void> {
    const fullUrl = url ? `${this.baseUrl}/${url}` : this.baseUrl;
    return this.http.delete<void>(fullUrl);
  }
}
