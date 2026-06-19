import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const ZPL_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('estadistica'),
        children: [
            {
                matcher: caseInsensitiveMatcher('metrica-paises'),
                loadComponent: () => import('./Estadistica/Metrica-paises/zlo0017p/zlo0017p').then(m => m.Zlo0017p)
            },
            {
                matcher: caseInsensitiveMatcher('metrica-tiendas'),
                loadComponent: () => import('./Estadistica/Metrica-tiendas/zlo0019p/zlo0019p').then(m => m.Zlo0019p)
            }
        ]
    }
];
