import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const LVR_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('directorio-telefonico'),
        children: [
            {
                matcher: caseInsensitiveMatcher('control'),
                loadComponent: () => import('./Directorio Telefonico/Control/zlo0046p/zlo0046p').then(m => m.Zlo0046p)
            },
            {
                matcher: caseInsensitiveMatcher('lista'),
                loadComponent: () => import('./Directorio Telefonico/Lista/zlo0045p/zlo0045p').then(m => m.Zlo0045p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('radio'),
        children: [
            {
                matcher: caseInsensitiveMatcher('control'),
                loadComponent: () => import('./Radio/Control/zlo0043p/zlo0043p').then(m => m.Zlo0043p)
            },
            {
                matcher: caseInsensitiveMatcher('informe'),
                loadComponent: () => import('./Radio/Informe/zlo0042p/zlo0042p').then(m => m.Zlo0042p)
            },
            {
                matcher: caseInsensitiveMatcher('musica'),
                loadComponent: () => import('./Radio/Musica/zlo0044p/zlo0044p').then(m => m.Zlo0044p)
            },
            {
                matcher: caseInsensitiveMatcher('revision'),
                loadComponent: () => import('./Radio/Revision/zlo0041p/zlo0041p').then(m => m.Zlo0041p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('reportes'),
        children: [
            {
                matcher: caseInsensitiveMatcher('descarga-excel-pedidos-web'),
                loadComponent: () => import('./Reportes/Descarga Excel Pedidos Web/zlo0052p/zlo0052p').then(m => m.Zlo0052p)
            }
        ]
    }
];
