import type { Routes } from '@angular/router';

/**
 * Rutas raiz de la aplicacion: cada feature folder define sus propias rutas
 * (welcome.routes.ts, errors.routes.ts) y aqui solo se cargan con loadChildren
 * para lazy loading por feature.
 * @author Steveen Cues
 * @version 1.0.0
 */
export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./welcome').then((m) => m.WELCOME_ROUTES),
  },
  {
    path: 'errors',
    loadChildren: () => import('./errors').then((m) => m.ERRORS_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'errors/404',
  },
];
