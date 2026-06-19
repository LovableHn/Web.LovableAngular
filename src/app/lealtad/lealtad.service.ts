import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiModulo } from '../../models/layout/layout-models';
import { MenuItem } from 'primeng/api';
import { BaseService } from '../../core/services/base.service';

@Injectable({
  providedIn: 'root'
})
export class LealtadService extends BaseService {
    
    constructor(http: HttpClient) {
        super(http, 'lealtad');
    }

    sendForm(payload: any) {
        return super.post(payload, 'formulario');
    }

}