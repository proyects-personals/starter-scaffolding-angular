---
id: tpl-new-theme
tipo: Plantilla
title: Plantilla de skill para temas
description: Esqueleto completo de la skill new-theme; copiar a .github/skills/new-theme/SKILL.md al adoptarla.
estado: vigente
relaciona: [ops-readme]
status: stable
---

# Plantilla: skill `new-theme`

## Proposito

Definir el flujo estandarizado para crear o modificar temas visuales con Tailwind 4 + DaisyUI 5 (tokens y modos claro/oscuro). Esta plantilla se copia a `.github/skills/new-theme/SKILL.md` cuando el repo la adopta.

## Advertencia critica

El modo oscuro lo controla UNA sola clase: `.app-dark` en `<html>`, leida por la variante `dark` de Tailwind y por el plugin DaisyUI. Si cambias el selector en `src/styles.scss`, actualiza tambien el `ThemeService`, o la UI quedara mixta.

## Contrato de un tema

```scss
/* src/styles.scss */
@use 'tailwindcss';
@plugin 'daisyui' {
  themes: light --default, dark --prefersdark;
}

/* Variante dark alineada con el ThemeService (.app-dark) */
@custom-variant dark (&:where(.app-dark, .app-dark *));

/* Tokens propios del proyecto (ademas de los de DaisyUI) */
@theme {
  --color-brand: #2563eb;
  --font-sans: 'Segoe UI', system-ui, sans-serif;
}
```

Regla de accesibilidad: cada color de texto debe leerse legiblemente sobre su fondo (contraste AA minimo) en ambos modos.

## Servicio de seleccion de tema (runtime)

```ts
import { Injectable, DOCUMENT, inject, signal } from "@angular/core";

/**
 * Alterna el modo claro u oscuro de la aplicacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Injectable({ providedIn: "root" })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly current = signal<"light" | "dark">("light");

  readonly theme = this.current.asReadonly();

  setTheme(theme: "light" | "dark"): void {
    const root = this.document.documentElement;
    root.classList.remove("app-dark");
    if (theme === "dark") {
      root.classList.add("app-dark");
    }
    this.current.set(theme);
  }
}
```

## Checklist de alta de tema nuevo

| # | Paso |
|---|---|
| 1 | Definir o ajustar los tokens en `src/styles.scss` (`@theme` y/o temas de DaisyUI en `@plugin 'daisyui'`). |
| 2 | Alinear el selector de modo oscuro entre la variante `dark` de Tailwind y el `ThemeService` (`.app-dark`). |
| 3 | Si el tema se selecciona en runtime, crear o ajustar el servicio en `@application` y registrarlo en `app.config.ts`. |
| 4 | Anadir `themes.<nombre>.name` y `themes.<nombre>.description` a TODOS los locales, dentro de `"themes"`. |
| 5 | Anadir specs unitarios: alternancia de clase del servicio y claves i18n presentes. |
| 6 | Documentar con JSDoc: `@description`, `@author Steveen Cues`, `@version`; sin caracteres especiales. |
| 7 | Verificar en navegador que TODOS los componentes cambian de modo a la vez. |
| 8 | Validar: `npm run lint && npx tsc -p tsconfig.app.json --noEmit && npm test && npm run build`. |

## Regla de Git (obligatoria)

El agente NUNCA ejecuta `git commit`, `git push` ni comandos que modifiquen el historial o el remoto. Al terminar, deja los cambios en el working tree, muestra `git status` y sugiere el comando de commit (ej. `git commit -m "feat(temas): agregar modo oscuro"`).

## Referencias

| Recurso | Ruta |
|---|---|
| Contrato completo con plantilla comentada y spec | [theme-contract.md](./new-theme/theme-contract.md) |
| Instrucciones globales del agente | `.github/copilot-instructions.md` del repo que adopta |
| Estilos globales | `src/styles.scss` del repo |