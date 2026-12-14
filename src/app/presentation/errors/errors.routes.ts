import type { Routes } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * Rutas del modulo errors (manejo de errores de navegacion).
 * @author Steveen Cues
 * @version 1.0.0
 */
export const ERRORS_ROUTES: Routes = [
  {
    path: APP_ROUTES.NOT_FOUND,
    loadComponent: () => import('./pages').then((m) => m.NotFoundScreenComponent),
  },
];
