import { Routes } from '@angular/router';
import { caseInsensitiveMatcher } from '../../app.routes';

export const ZFA_ROUTES: Routes = [
    {
        matcher: caseInsensitiveMatcher('consultas'),
        children: [
            {
                matcher: caseInsensitiveMatcher('comp-ventas-x-genero-en-unidades'),
                loadComponent: () => import('./Consultas/Comp-ventas-x-genero-en-unidades/zlo0040p/zlo0040p').then(m => m.Zlo0040p)
            },
            {
                matcher: caseInsensitiveMatcher('comp-ventas-x-marca-rango-meses-pais-tienda'),
                loadComponent: () => import('./Consultas/Comp-ventas-x-marca-rago-meses-pais-tienda/zlo0003p/zlo0003p').then(m => m.Zlo0003p)
            },
            {
                matcher: caseInsensitiveMatcher('comp-ventas-x-rango-de-fechas'),
                loadComponent: () => import('./Consultas/Comp-ventas-x-rango-de-fechas/zlo0036p/zlo0036p').then(m => m.Zlo0036p)
            },
            {
                matcher: caseInsensitiveMatcher('comp-ventas-x-tienda-en-unidades'),
                loadComponent: () => import('./Consultas/Comp-ventas-x-tienda-en-unidades/zlo0039p/zlo0039p').then(m => m.Zlo0039p)
            },
            {
                matcher: caseInsensitiveMatcher('consulta-de-ventas-por-vendedor'),
                loadComponent: () => import('./Consultas/Consulta-de-ventas-por-vendedor/zlo0007p/zlo0007p').then(m => m.Zlo0007p)
            },
            {
                matcher: caseInsensitiveMatcher('consulta-de-ventas-resumida'),
                loadComponent: () => import('./Consultas/Consulta-de-ventas-resumida/zlo0001p/index').then(m => m.ZLO0001P)
            },
            {
                matcher: caseInsensitiveMatcher('consulta-de-ventas-resumida-paises'),
                loadComponent: () => import('./Consultas/Consulta-de-ventas-resumida-paises/zlo0020p/zlo0020p').then(m => m.Zlo0020p)
            },
            {
                matcher: caseInsensitiveMatcher('ventas-fabrica'),
                loadComponent: () => import('./Consultas/Ventas-Fabrica/zlo0054p/zlo0054p').then(m => m.Zlo0054p)
            },
            {
                matcher: caseInsensitiveMatcher('ventas-comparativos-marca-pais-puntos-de-venta'),
                loadComponent: () => import('./Consultas/Ventas-comparativos-marca-pais-puntos-de-venta/zlo0006p/zlo0006p').then(m => m.Zlo0006p)
            }
        ]
    },
    {
        matcher: caseInsensitiveMatcher('vta-por-clasificacion'),
        children: [
            {
                matcher: caseInsensitiveMatcher('fabrica'),
                loadComponent: () => import('./VTA Por clasificacion de prod/Fabrica/zlo0025p/zlo0025p').then(m => m.Zlo0025p)
            },
            {
                matcher: caseInsensitiveMatcher('paises'),
                loadComponent: () => import('./VTA Por clasificacion de prod/Paises/zlo0024p/zlo0024p').then(m => m.Zlo0024p)
            },
            {
                matcher: caseInsensitiveMatcher('tiendas'),
                loadComponent: () => import('./VTA Por clasificacion de prod/Tiendas/zlo0026p/zlo0026p').then(m => m.Zlo0026p)
            }
        ]
    }
];
