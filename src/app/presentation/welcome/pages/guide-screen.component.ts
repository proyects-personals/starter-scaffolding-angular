import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * @component GuideScreenComponent
 * @description
 * Segunda pantalla del modulo welcome: demuestra el patron de multiples
 * pages dentro de un feature module con routing propio.
 * @layer Presentation
 * @author Steveen Cues
 * @version 1.0.0
 */
@Component({
  selector: 'app-guide-screen',
  imports: [RouterLink],
  template: `
    <main class="flex min-h-screen flex-col items-center justify-center gap-4 bg-base-200 p-6">
      <h1 class="text-3xl font-bold text-base-content">Guia de inicio</h1>
      <p class="text-base-content/70">
        Pagina generada como ejemplo del patron de pages del modulo welcome.
      </p>
      <a [routerLink]="['/' + routes.WELCOME]" class="btn btn-primary">Volver a bienvenidos</a>
    </main>
  `,
})
export class GuideScreenComponent {
  protected readonly routes = APP_ROUTES;
  protected readonly steps = signal<string[]>([
    'Crea el componente en welcome/pages/',
    'Exportalo en welcome/pages/index.ts',
    'Registra la ruta en welcome/welcome.routes.ts',
    'Agrega el path a APP_ROUTES en @domain/constants/router',
  ]);
}
