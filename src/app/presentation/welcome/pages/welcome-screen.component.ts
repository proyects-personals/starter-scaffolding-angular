import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_ROUTES } from '@domain';

/**
 * @component WelcomeComponent
 * @description
 * Pantalla de bienvenida del modulo welcome. Demuestra la navegacion hacia
 * otra page del mismo modulo via RouterLink con constantes de APP_ROUTES.
 * @layer Presentation
 * @author Steveen Cues
 * @version 1.0.0
 */
@Component({
  selector: 'app-welcome-component',
  imports: [RouterLink],
  templateUrl: './welcome-screen.component.html',
  styleUrl: './welcome-screen.component.scss',
})
export class WelcomeComponent {
  protected readonly routes = APP_ROUTES;
  protected readonly title = signal('steveen');
}
