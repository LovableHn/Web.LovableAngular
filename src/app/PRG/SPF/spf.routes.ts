import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const SPF_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('sincronizacion'),
        children: [
            {
                matcher: caseInsensitiveMatcher('clientes'),
                loadComponent: () => import('./sincronizacion/clientes/zlo0062p/clientes').then(m => m.Clientes)
            },
            {
                matcher: caseInsensitiveMatcher('ordenes'),
                loadComponent: () => import('./sincronizacion/ordenes/zlo0061p/ordenes').then(m => m.Ordenes)
            },
            {
                matcher: caseInsensitiveMatcher('productos'),
                loadComponent: () => import('./sincronizacion/productos/zlo0062p/productos').then(m => m.Productos)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('base-de-datos'),
        children: [
            {
                matcher: caseInsensitiveMatcher('clientes'),
                loadComponent: () => import('./database/Clientes/zlo0065p/clientes').then(m => m.Clientes)
            },
            {
                matcher: caseInsensitiveMatcher('ordenes'),
                loadComponent: () => import('./database/Ordenes/zlo0066p/ordenes').then(m => m.Ordenes)
            }
        ]
    }
];
