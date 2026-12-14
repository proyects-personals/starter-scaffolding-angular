import type { Routes } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * Rutas del modulo welcome (onboarding).
 * @author Steveen Cues
 * @version 1.0.0
 */
export const WELCOME_ROUTES: Routes = [
  {
    path: APP_ROUTES.WELCOME,
    loadComponent: () => import('./pages').then((m) => m.WelcomeComponent),
  },
  {
    path: APP_ROUTES.GUIDE,
    loadComponent: () => import('./pages').then((m) => m.GuideScreenComponent),
  },
  {
    path: '',
    redirectTo: APP_ROUTES.WELCOME,
    pathMatch: 'full',
  },
];
