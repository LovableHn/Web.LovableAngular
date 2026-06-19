import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const MRP_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('consultas'),
        children: [
            {
                matcher: caseInsensitiveMatcher('explosion-de-materiales'),
                loadComponent: () => import('./Consultas/Explosion-de-materiales/zlo0048p/zlo0048p').then(m => m.Zlo0048p)
            },
            {
                matcher: caseInsensitiveMatcher('trazabilidad-de-ordenes'),
                loadComponent: () => import('./Consultas/Trazabilidad-de-ordenes/zlo0047p/zlo0047p').then(m => m.Zlo0047p)
            }
        ]
    }
];
