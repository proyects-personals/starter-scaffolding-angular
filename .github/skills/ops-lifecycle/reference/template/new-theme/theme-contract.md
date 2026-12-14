---
id: tpl-new-theme-contract
tipo: Plantilla
title: Contrato completo de un tema
description: Plantilla comentada de tokens Tailwind/DaisyUI, servicio de tema y spec de ejemplo; acompana a la plantilla de skill new-theme.
estado: vigente
relaciona: [tpl-new-theme]
status: stable
---

# Contrato: skill `new-theme`

## Proposito

Contrato completo de un tema con plantilla comentada, tabla de tokens Tailwind/DaisyUI y spec de ejemplo. Complementa la plantilla de flujo ([SKILL-theme.md](../SKILL-theme.md)); aqui solo vive el detalle tecnico.

## Contrato completo de un tema

```scss
/* src/styles.scss */

/**
 * Tema corporativo azul para la aplicacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
@use 'tailwindcss';
@plugin 'daisyui' {
  themes: light --default, dark --prefersdark;
}

@custom-variant dark (&:where(.app-dark, .app-dark *));

@theme {
  --color-brand: #2563eb;
  --color-brand-content: #ffffff;
  --color-surface: #ffffff;
  --color-surface-dark: #0f172a;
  --font-sans: 'Segoe UI', system-ui, sans-serif;
}
```

## Los tokens obligatorios del bloque @theme

| Grupo | Tokens | Uso |
|---|---|---|
| Marca | `brand`, `brand-content` | Color de marca y contraste encima (botones primarios). |
| Superficie | `surface`, `surface-dark` | Fondo de pagina claro y oscuro. |
| Tipografia | `font-sans` | Familia tipografica global. |

Los tokens de componentes (`base-100`, `base-content`, `primary`, etc.) los aporta DaisyUI; no los redefinas salvo override deliberado.

Regla de accesibilidad: cada `*content` debe leerse legiblemente sobre su token par (contraste AA minimo) en modo claro y oscuro.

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

## Plantilla de entradas i18n (todos los locales)

```json
{
  "themes": {
    "brand": {
      "name": "Azul corporativo",
      "description": "Tema claro con acentos azules corporativos."
    }
  }
}
```

- Todos los locales deben tener exactamente la misma estructura.
- La clave va dentro de `"themes"`.
- Sin caracteres especiales en las descripciones (solo letras, numeros, espacios y `. , ; : ( ) -`).

## Plantilla de spec del servicio de tema

```ts
import { TestBed } from "@angular/core/testing";

import { ThemeService } from "./theme.service";

describe("ThemeService", () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
    document.documentElement.classList.remove("app-dark");
  });

  it("alterna la clase app-dark del documento", () => {
    service.setTheme("dark");
    expect(document.documentElement.classList.contains("app-dark")).toBe(true);
    expect(service.theme()).toBe("dark");

    service.setTheme("light");
    expect(document.documentElement.classList.contains("app-dark")).toBe(false);
  });
});
```

## Referencias

| Recurso | Ruta |
|---|---|
| Flujo completo del tema | [SKILL-theme.md](../SKILL-theme.md) |
| Estilos globales | `src/styles.scss` del repo |