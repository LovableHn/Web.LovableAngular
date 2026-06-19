import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../../models/api-response-models';
import { UserData } from '../../models/login.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://172.16.15.20/API.LovablePHP';

  getAccess(user: string, ps: string): Observable<ApiResponse<UserData[]>> {
    // Trim spaces like PHP does: trim($name), trim($ps)
    user = user.trim();
    ps = ps.trim();
    return this.http.get<ApiResponse<UserData[]>>(`${this.baseUrl}/Access/GetAccess/?user=${encodeURIComponent(user)}&ps=${encodeURIComponent(ps)}`);
  }
}
