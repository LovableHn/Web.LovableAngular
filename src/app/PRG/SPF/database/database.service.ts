import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../../core/environments/environment";
import { ApiResponse } from "../../../../models/api-response-models";
@Injectable({
    providedIn: 'root'
})

export class ClientesShopifyService {

    private http = inject(HttpClient);

    compararClientesBackup(codigos: number[]): Observable<ApiResponse<any[]>> {
        const codigosStr = codigos.join(',');
        const apiURLClientes = `${environment.apiUrl}/clientes/comparar/${codigosStr}`;
        return this.http.get<ApiResponse<any[]>>(apiURLClientes);
    }

    recuperarClientesBackup(body: { clienteProduccion: any, clienteRespaldo: any }): Observable<ApiResponse<{ pais: string; email: string; newCodcli: string }>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/recuperar-respaldo`;
        return this.http.post<ApiResponse<any>>(apiURLClientes, body);
    }


    eliminarDireccionVacia(codcli: string, email: string, rrn: string): Observable<ApiResponse<any>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/eliminar-direccion-vacia`;
        return this.http.post<ApiResponse<any>>(apiURLClientes, { codcli, email, rrn });
    }
    actualizarCodcliEmail(codcli: string, email: string, nuevoCodcli: string): Observable<ApiResponse<any>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/actualizar-codcli-email`;
        return this.http.put<ApiResponse<any>>(apiURLClientes, { codcli, email, nuevoCodcli });
    }
    crearBackup(codcli: string): Observable<ApiResponse<any>> {
        const apiURLClientes = `${environment.apiUrl}/clientes/crear-backup`;
        return this.http.post<ApiResponse<any>>(apiURLClientes, { codcli });
    }
    /** Busca un cliente en Shopify por email y país */
    getClienteShopifyByEmail(pais: string, email: string): Observable<any> {
        const url = `https://portal.lovable.com.hn/api.lovablehn/v1/shopify/customers/${pais.toLowerCase()}/by-email?email=${email}`;
        return this.http.get<any>(url);
    }

    /** Actualiza el codcli del cliente en Shopify */
    updateClienteShopifyCodeCli(pais: string, shopifyId: string, codcli: string): Observable<any> {
        const url = `https://portal.lovable.com.hn/api.lovablehn/v1/shopify/customers/${pais.toLowerCase()}/codcli/${shopifyId}/${codcli}`;
        return this.http.put<any>(url, {});
    }

    /** Actualiza el nombre del cliente en Shopify */
    updateClienteShopifyName(pais: string, shopifyId: string, firstName: string, lastName?: string): Observable<any> {
        const url = `https://portal.lovable.com.hn/api.lovablehn/v1/shopify/customers/${pais.toLowerCase()}/name/${shopifyId}`;
        const payload: any = {
            firstName: firstName,
            lastName: lastName
        };
        return this.http.put<any>(url, payload);
    }

}

export class OrdenesService {

    private http = inject(HttpClient);

}