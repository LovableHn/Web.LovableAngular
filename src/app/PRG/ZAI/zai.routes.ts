import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const ZAI_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('consultas'),
        children: [
            {
                matcher: caseInsensitiveMatcher('analisis-de-vista-precio-lempiras-vs-dolares'),
                loadComponent: () => import('./Consultas/Analisis-de-vista-precio-lempiras-vs-dolares/zlo0058p/zlo0058p').then(m => m.Zlo0058p)
            },
            {
                matcher: caseInsensitiveMatcher('planeacion-agregada'),
                loadComponent: () => import('./Consultas/Planeacion-agregada/zlo0013p/zlo0013p').then(m => m.ZLO0013P)
            },
            {
                matcher: caseInsensitiveMatcher('ventas-por-estilo'),
                loadComponent: () => import('./Consultas/Ventas-por-estilo/zlo0063p/zlo0063p').then(m => m.Zlo0063p)
            }
        ]
    }
];
