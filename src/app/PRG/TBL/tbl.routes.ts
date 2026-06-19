import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const TBL_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('tareas'),
        children: [
            {
                matcher: caseInsensitiveMatcher('casos-asignados'),
                loadComponent: () => import('./Tareas/Casos-asignados/zlo0034p/zlo0034p').then(m => m.Zlo0034p)
            },
            {
                matcher: caseInsensitiveMatcher('cronograma'),
                loadComponent: () => import('./Tareas/Cronograma/zlo0035p/zlo0035p').then(m => m.Zlo0035p)
            },
            {
                matcher: caseInsensitiveMatcher('planeacion'),
                loadComponent: () => import('./Tareas/Planeacion/zlo0064p/planeacion').then(m => m.ZLO0064P)
            }
        ]
    }
];
