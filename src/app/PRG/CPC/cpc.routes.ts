import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const CPC_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('consultas'),
        children: [
            {
                matcher: caseInsensitiveMatcher('saldos-de-cuentas-por-cobrar'),
                loadComponent: () => import('./consultas/Saldos-de-Cuentas-por-Cobrar/zlo0038p/zlo0038p').then(m => m.ZLO0038P)
            }
        ]
    }
];
