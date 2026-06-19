import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const MRC_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('consumo'),
        children: [
            {
                matcher: caseInsensitiveMatcher('captura-de-consumo-de-impresiones'),
                loadComponent: () => import('./Consumo/Captura-de-consumo-de-impresiones/zlo0052p/zlo0052p').then(m => m.Zlo0052p)
            },
            {
                matcher: caseInsensitiveMatcher('cierre-de-mes'),
                loadComponent: () => import('./Consumo/Cierre-de-mes/zlo0049p/zlo0049p').then(m => m.Zlo0049p)
            },
            {
                matcher: caseInsensitiveMatcher('consulta-de-ordenes'),
                loadComponent: () => import('./Consumo/Consulta-de-ordenes/zlo0056p/zlo0056p').then(m => m.Zlo0056p)
            },
            {
                matcher: caseInsensitiveMatcher('correo-de-notificaciones-de-orden'),
                loadComponent: () => import('./Consumo/Correo-denotificaciones-de-orden/zlo0055p/zlo0055p').then(m => m.Zlo0055p)
            },
            {
                matcher: caseInsensitiveMatcher('generacion-de-ordenes-de-produccion'),
                loadComponent: () => import('./Consumo/Generacion-de-ordenes-de-produccion/zlo0050p/zlo0050p').then(m => m.Zlo0050p)
            },
            {
                matcher: caseInsensitiveMatcher('portafolio-publicitario'),
                loadComponent: () => import('./Consumo/Portafolio-publicitario/zlo0059p/zlo0059p').then(m => m.Zlo0059p)
            },
            {
                matcher: caseInsensitiveMatcher('reporte'),
                loadComponent: () => import('./Consumo/Reporte/zlo0053p/zlo0053p').then(m => m.Zlo0053p)
            }
        ]
    }
];
