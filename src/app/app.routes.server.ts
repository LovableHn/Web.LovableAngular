import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Server
  },
  {
    path: 'inicio',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  }
  // Las rutas con matchers (ZAI/ZLO0013P, SPF/ordenes, SPF/Clientes) 
  // se renderizan en el cliente por defecto y no pueden estar aquí
];
