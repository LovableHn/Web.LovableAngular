import { Routes, UrlMatcher, UrlSegment } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Home } from './layout/home/home';
import { DomainGuard } from '../core/guards/domain.guard';

export const caseInsensitiveMatcher = (pattern: string): UrlMatcher => {
  const patternSegments = pattern.split('/').map(s => s.toLowerCase());
  return (segments: UrlSegment[]) => {
    if (segments.length < patternSegments.length) {
      return null;
    }
    const match = patternSegments.every((patternSeg, index) =>
      segments[index].path.toLowerCase() === patternSeg
    );
    return match ? { consumed: segments.slice(0, patternSegments.length) } : null;
  };
};

export const routes: Routes = [
  {
    matcher: caseInsensitiveMatcher('login'),
    loadComponent: () => import('./users/login/login').then(m => m.Login)
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [DomainGuard],
    children: [
      { path: '', pathMatch: 'full', component: Home },
      { path: 'inicio', component: Home },

      { path: 'CPC', loadChildren: () => import('./PRG/CPC/cpc.routes').then(m => m.CPC_ROUTES) },
      { path: 'ENC', loadChildren: () => import('./PRG/ENC/enc.routes').then(m => m.ENC_ROUTES) },
      { path: 'LVR', loadChildren: () => import('./PRG/LVR/lvr.routes').then(m => m.LVR_ROUTES) },
      { path: 'MRC', loadChildren: () => import('./PRG/MRC/mrc.routes').then(m => m.MRC_ROUTES) },
      { path: 'MRP', loadChildren: () => import('./PRG/MRP/mrp.routes').then(m => m.MRP_ROUTES) },
      { path: 'SPF', loadChildren: () => import('./PRG/SPF/spf.routes').then(m => m.SPF_ROUTES) },
      { path: 'TBL', loadChildren: () => import('./PRG/TBL/tbl.routes').then(m => m.TBL_ROUTES) },
      { path: 'ZAI', loadChildren: () => import('./PRG/ZAI/zai.routes').then(m => m.ZAI_ROUTES) },
      { path: 'ZDD', loadChildren: () => import('./PRG/ZDD/zdd.routes').then(m => m.ZDD_ROUTES) },
      { path: 'ZFA', loadChildren: () => import('./PRG/ZFA/zfa.routes').then(m => m.ZFA_ROUTES) },
      { path: 'ZPL', loadChildren: () => import('./PRG/ZPL/zpl.routes').then(m => m.ZPL_ROUTES) },
      { path: 'ZPT', loadChildren: () => import('./PRG/ZPT/zpt.routes').then(m => m.ZPT_ROUTES) },
    ]
  },
  {
    matcher: caseInsensitiveMatcher('zai/ventas-por-estilo'),
    loadComponent: () => import('./PRG/ZAI/Consultas/Ventas-por-estilo/zlo0063p/zlo0063p').then(m => m.Zlo0063p)
  },
  {
    path: 'zai/ventas-por-estilo/:estilo',
    loadComponent: () => import('./PRG/ZAI/Consultas/Ventas-por-estilo/zlo0063p/zlo0063p').then(m => m.Zlo0063p)
  },
  {
    matcher: caseInsensitiveMatcher('formulario'),
    loadComponent: () => import('./lealtad/formulario/formulario-lealtad').then(m => m.FormularioLealtad)
  },
  {
    path: 'formulario/:tienda',
    loadComponent: () => import('./lealtad/formulario/formulario-lealtad').then(m => m.FormularioLealtad)
  },
  {
    path: '**',
    redirectTo: 'inicio'
  }
];
