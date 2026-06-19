import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../core/environments/environment";
@Injectable({
    providedIn: 'root'
  })

export class ExcelService {

    private http = inject(HttpClient);

    exportExcel(data: any): Observable<ArrayBuffer> {
        const apiURLExcel = `${environment.apiUrl}/excel`;
        return this.http.post(apiURLExcel, data, { 
            responseType: 'arraybuffer' 
        }) as Observable<ArrayBuffer>;
    }
}