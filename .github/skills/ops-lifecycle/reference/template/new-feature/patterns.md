---
id: tpl-new-feature-patterns
tipo: Plantilla
title: Patrones y plantillas de codigo para features
description: Plantillas listas para copiar de componente, test y caso de uso; acompana a la plantilla de skill new-feature.
estado: vigente
relaciona: [tpl-new-feature]
status: stable
---

# Patrones: skill `new-feature`

## Proposito

Plantillas de codigo listas para copiar y adaptar al implementar una feature. Complementa la plantilla de flujo ([SKILL.md](../SKILL.md)); aqui solo vive codigo de ejemplo.

## Plantilla de componente de presentacion

```ts
import { Component, input } from "@angular/core";

/**
 * Tarjeta de usuario con acciones de edicion y eliminacion.
 * @author Steveen Cues
 * @version 1.0.0
 */
@Component({
  selector: "app-user-card",
  imports: [],
  template: `
    <article class="flex flex-col gap-4 rounded-lg bg-base-100 p-4 shadow md:flex-row md:items-center lg:p-6">
      <div class="min-w-0 flex-1">
        <h3 class="text-base font-semibold lg:text-lg">{{ name() }}</h3>
        <p class="text-sm text-base-content/70">Detalle</p>
      </div>
      <div class="flex gap-2">
        <button type="button" class="btn btn-primary btn-sm">Editar</button>
        <button type="button" class="btn btn-ghost btn-sm">Eliminar</button>
      </div>
    </article>
  `,
})
export class UserCard {
  readonly name = input.required<string>();
}
```

Puntos clave de la plantilla:

- Componente standalone (implicito: sin `standalone: true`) con `selector` con prefijo `app-` y template inline.
- Signals con `input.required` para entradas inmutables; todo estado con signals.
- Layout responsive: `flex-col` en movil, `md:flex-row` en tablet o superior.
- Tokens de Tailwind 4 + DaisyUI: `bg-base-100`, `text-base-content/70`, `btn btn-primary` (DaisyUI ya esta registrado en `src/styles.scss`).
- Tipografia escalonada: `text-base` en movil, `lg:text-lg` en desktop.
- JSDoc en la clase, sin caracteres especiales.

## Plantilla de spec unitario

```ts
import { TestBed } from "@angular/core/testing";

import { UserCard } from "./user-card.component";

describe("UserCard", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCard],
    }).compileComponents();
  });

  it("crea el componente", () => {
    const fixture = TestBed.createComponent(UserCard);
    fixture.componentRef.setInput("name", "Nombre");
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("h3")?.textContent).toContain("Nombre");
  });
});
```

Reglas del spec:

- Vive junto al componente: `src/app/presentation/<ruta>/user-card.component.spec.ts`.
- `TestBed.configureTestingModule` con los imports standalone del componente.
- Ejecutar solo lo afectado: `npm test -- user-card`.

## Plantilla de caso de uso (application)

```ts
/**
 * Calcula el total de una lista de items con descuento opcional.
 * @author Steveen Cues
 * @version 1.0.0
 */
export interface CalculateTotalInput {
  readonly items: readonly { readonly price: number }[];
  readonly discount?: number;
}

export function calculateTotal(input: CalculateTotalInput): number {
  const subtotal = input.items.reduce((sum, item) => sum + item.price, 0);
  const discount = input.discount ?? 0;
  return subtotal - subtotal * (discount / 100);
}
```

El spec del caso de uso vive en `src/app/application/<ruta>/calculate-total.spec.ts` y cubre camino feliz, descuento cero y lista vacia.

## Referencias

| Recurso | Ruta |
|---|---|
| Flujo completo de la feature | [SKILL.md](../SKILL.md) |
| Setup de tests | `src/setup-jest.ts` del repo |

## Reglas transversales (recordatorio)

1. Responsive con Tailwind en toda la UI (`sm:`, `md:`, `lg:`, `xl:`).
2. Respetar la estructura en capas; nunca saltarse capas.
3. Specs obligatorios junto al codigo.
4. JSDoc en todos los exports, sin caracteres especiales.
5. Toda cadena visible pasa por i18n y existe en todos los locales.