import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const ZPT_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('inventarios'),
        children: [
            {
                matcher: caseInsensitiveMatcher('fabrica-tiendas'),
                loadComponent: () => import('./Inventarios/Fabrica-tiendas/zlo0002p/index').then(m => m.ZLO0002P)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('analisis-movimiento-estilos'),
        children: [
            {
                matcher: caseInsensitiveMatcher('fabrica-tiendas'),
                loadComponent: () => import('./Analisis de movimiento de estilos/Fabrica-tiendas/zlo0012p/zlo0012p').then(m => m.Zlo0012p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('analisis-rotacion-inventario'),
        children: [
            {
                matcher: caseInsensitiveMatcher('fabrica-tiendas'),
                loadComponent: () => import('./Analisis de rotacion de inventario/Fabrica-tiendas/zlo0014p/zlo0014p').then(m => m.Zlo0014p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('inventario-por-clasificacion'),
        children: [
            {
                matcher: caseInsensitiveMatcher('fabricas'),
                loadComponent: () => import('./Inventario por clasificacion de prod/Fabricas/zlo0010p/zlo0010p').then(m => m.Zlo0010p)
            },
            {
                matcher: caseInsensitiveMatcher('paises'),
                loadComponent: () => import('./Inventario por clasificacion de prod/Paises/zlo0009p/zlo0009p').then(m => m.Zlo0009p)
            },
            {
                matcher: caseInsensitiveMatcher('tiendas'),
                loadComponent: () => import('./Inventario por clasificacion de prod/Tiendas/zlo0014p/zlo0014p').then(m => m.Zlo0014p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('meses-de-inventario'),
        children: [
            {
                matcher: caseInsensitiveMatcher('historico-por-tiendas'),
                loadComponent: () => import('./Meses de inventario/Historico-por-tiendas/zlo0067p/zlo0067p').then(m => m.Zlo0067p)
            },
            {
                matcher: caseInsensitiveMatcher('por-linea-fabrica-tienda-6m'),
                loadComponent: () => import('./Meses de inventario/Por-Linea-fabrica-tienda-6M/zlo0008p/zlo0008p').then(m => m.Zlo0008p)
            },
            {
                matcher: caseInsensitiveMatcher('por-linea-fabrica-tienda-historico'),
                loadComponent: () => import('./Meses de inventario/Por-linea-fabrica-tienda-historico/zlo0029p/zlo0029p').then(m => m.Zlo0029p)
            },
            {
                matcher: caseInsensitiveMatcher('tienda-historico'),
                loadComponent: () => import('./Meses de inventario/Tienda-historico/zlo0028p/zlo0028p').then(m => m.Zlo0028p)
            },
            {
                matcher: caseInsensitiveMatcher('tiendas-6m'),
                loadComponent: () => import('./Meses de inventario/tiendas-6M/zlo0005p/zlo0005p').then(m => m.Zlo0005p)
            }
        ]
    }
];
