import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const ENC_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('cliente-web'),
        children: [
            {
                matcher: caseInsensitiveMatcher('cancelacion'),
                loadComponent: () => import('./Cliente-web/Cancelacion/zlo0031p/zlo0031p').then(m => m.ZLO0031P)
            },
            {
                matcher: caseInsensitiveMatcher('registro'),
                loadComponent: () => import('./Cliente-web/Registro/zlo0030p/zlo0030p').then(m => m.ZLO0030P)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('pedidos-web'),
        children: [
            {
                matcher: caseInsensitiveMatcher('reactivacion-o-inscripcion'),
                loadComponent: () => import('./Pedido-web/Reactivacion-o-inscripcion/zlo0022p/zlo0022p').then(m => m.ZLO0022P)
            },
            {
                matcher: caseInsensitiveMatcher('confirmacion-de-pago'),
                loadComponent: () => import('./Pedido-web/Confirmacion-de-pago/zlo0037p/zlo0037p').then(m => m.ZLO0037P)
            },
            {
                matcher: caseInsensitiveMatcher('pedidos-nuevos'),
                loadComponent: () => import('./Pedido-web/Pedidos-nuevos/zlo0021p/zlo0021p').then(m => m.ZLO0021P)
            }
        ]
    }
];
