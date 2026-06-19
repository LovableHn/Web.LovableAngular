import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const ZDD_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('documentos'),
        children: [
            {
                matcher: caseInsensitiveMatcher('facturas'),
                loadComponent: () => import('./Documentos/Facturas/zlo0033p/zlo0033p').then(m => m.Zlo0033p)
            },
            {
                matcher: caseInsensitiveMatcher('requisiciones'),
                loadComponent: () => import('./Documentos/Requisiciones/zlo0032p/zlo0032p').then(m => m.Zlo0032p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('entregas'),
        children: [
            {
                matcher: caseInsensitiveMatcher('consultar'),
                loadComponent: () => import('./Entregas/Consultar/zlo0016p/zlo0016p').then(m => m.Zlo0016p)
            },
            {
                matcher: caseInsensitiveMatcher('revisiones'),
                loadComponent: () => import('./Entregas/Revisiones/zlo0018p/zlo0018p').then(m => m.Zlo0018p)
            },
            {
                matcher: caseInsensitiveMatcher('subir'),
                loadComponent: () => import('./Entregas/Subir/zlo0015p/zlo0015p').then(m => m.Zlo0015p)
            }
        ]
    }
];
