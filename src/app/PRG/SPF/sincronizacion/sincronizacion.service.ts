import { HttpClient } from "@angular/common/http";
import { inject, Injectable, NgZone } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class SyncronizacionService {
    private eventSource!: EventSource;

    private http = inject(HttpClient);
    constructor(private zone: NgZone) { }

    syncOrder(orden: any, countryCode: string, tipoSincronizacion: string, todosOrdenes: boolean = false): Observable<any> {
        let apiURLSincronizacion: string;

        const ordenId = (todosOrdenes || !orden) ? 'all' : orden;

        switch (tipoSincronizacion) {
            case 'dev-to-prod':
                apiURLSincronizacion = `http://172.16.15.20:8000/api.lovablehn/v1/shopify/ordersRT/${countryCode}/${ordenId}/syncDevToProd`;
                break;
            case 'delete-order':
                apiURLSincronizacion = `http://172.16.15.20:8000/api.lovablehn/v1/shopify/ordersRT/${countryCode}/${ordenId}/delete-order`;
                break;
            case 'update-po-number':
                apiURLSincronizacion = `http://172.16.15.20:8000/api.lovablehn/v1/shopify/ordersRT/${countryCode}/${ordenId}/null/update-po-number`;
                break;
            default:
                apiURLSincronizacion = `http://172.16.15.20:8000/api.lovablehn/v1/shopify/ordersRT/${countryCode}/${ordenId}/sync-to-as400`;
                break;
        }
        return new Observable((observer: any) => {
            this.eventSource = new EventSource(apiURLSincronizacion);
            this.eventSource.onmessage = (event) => {
                this.zone.run(() => {
                    observer.next(JSON.parse(event.data));
                });
            };
            this.eventSource.onerror = (error) => {
                console.error('Error en SSE:', error);
                this.zone.run(() => {
                    observer.error(error);
                });
            };
            return () => {
                this.eventSource?.close();
            };
        });
    }

    syncClient(cliente: any, countryCode: string, tipoSincronizacion: string, todosClientes: boolean = false): Observable<any> {
        let apiURLSincronizacion: string;

        const clienteId = (todosClientes || !cliente) ? 'all' : cliente;

        apiURLSincronizacion = `http://172.16.15.20:8000/api.lovablehn/v1/shopify/customersRT/${countryCode}/${clienteId}/syncDevToProd`;
        if (tipoSincronizacion !== 'dev-to-prod') {
            apiURLSincronizacion = `http://172.16.15.20:8000/api.lovablehn/v1/shopify/customersRT/${countryCode}/${clienteId}/sync-to-as400`;
        }
        return new Observable((observer: any) => {
            this.eventSource = new EventSource(apiURLSincronizacion);
            this.eventSource.onmessage = (event) => {
                this.zone.run(() => {
                    observer.next(JSON.parse(event.data));
                });
            };
            this.eventSource.onerror = (error) => {
                console.error('Error en SSE:', error);
                this.zone.run(() => {
                    observer.error(error);
                });
            };
            return () => {
                this.eventSource?.close();
            };
        });
    }
}