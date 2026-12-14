---
id: tpl-new-feature
tipo: Plantilla
title: Plantilla de skill para features
description: Esqueleto completo de la skill new-feature; copiar a .github/skills/new-feature/SKILL.md al adoptarla.
estado: vigente
relaciona: [ops-readme]
status: stable
---

# Plantilla: skill `new-feature`

## Proposito

Definir el flujo estandarizado para implementar una feature de punta a punta sin romper la arquitectura del proyecto. Esta plantilla se copia a `.github/skills/new-feature/SKILL.md` cuando el repo la adopta; no se usa directamente desde aqui.

## Reglas transversales

| # | Regla | Detalle |
|---|---|---|
| 1 | Responsive con Tailwind + DaisyUI | Toda la UI usa breakpoints (`sm:`, `md:`, `lg:`, `xl:`) y componentes/tokens de DaisyUI; se verifica en movil, tablet y desktop. |
| 2 | Estructura en capas | La UI en `presentation/`; la logica en `domain/`, `application/`, `infrastructure/`. Nunca saltarse capas. |
| 3 | Specs unitarios | Todo lo agregado lleva su spec junto al codigo; una feature sin tests esta incompleta. |
| 4 | Documentacion JSDoc | Todo export publico con bloque JSDoc; sin caracteres especiales en la descripcion. |
| 5 | Standalone implicito y signals | Sin `standalone: true` (default en Angular 22); cada componente declara sus `imports`. Estado siempre con signals (`signal`, `computed`, `input`, `output()`); prohibidos `@Input()`/`@Output()` legacy. |
| 6 | Solo Tailwind + DaisyUI | Widgets (modales, dropdowns, toasts, tabs) se construyen con DaisyUI o CSS propio; no instalar librerias de UI con licencia (PrimeNG, Kendo, etc.). |

## Flujo de trabajo

### Paso 1. Ubicar la logica segun su capa

| Capa | Ruta | Contenido |
|---|---|---|
| domain | `src/app/domain/` | Reglas de negocio, modelos e interfaces (crear `index.ts` barrel si no existe). |
| application | `src/app/application/` | Casos de uso, servicios y orquestacion. |
| infrastructure | `src/app/infrastructure/` | Adaptadores externos (API, storage). |
| presentation | `src/app/presentation/` | Componentes standalone y pantallas enrutadas (`pages/`, `controls/`). |

Regla de dependencias: presentation consume application; application consume domain. Nunca al reves.

### Paso 2. Implementar la UI

- Componentes standalone (implicito, sin `standalone: true`) con selector `app-kebab-case` y `imports` explicitos.
- Estado SIEMPRE con signals: `input`/`input.required` para entradas, `signal`/`computed` para estado, `output()` para eventos; prohibidos `@Input()`/`@Output()` legacy y propiedades mutables sin signal.
- Clases Tailwind 4 + tokens de DaisyUI (`bg-base-100`, `text-base-content`, `btn btn-primary`); responsive obligatorio: `flex flex-col md:flex-row`, `grid grid-cols-1 lg:grid-cols-3`, tipografia escalonada (`text-base lg:text-lg`).
- Control flow nativo en templates: `@if`, `@for`, `@switch`.
- Widgets (modal, dropdown, toast, tabs): construirlos con DaisyUI o CSS propio; no instalar librerias de UI con licencia.

### Paso 3. Enrutar

1. Registrar la ruta en `src/app/presentation/app.routes.ts` con `loadComponent` (lazy).
2. La pantalla vive en `@presentation/pages/<modulo>/`.
3. Constantes de rutas en `@domain/constants/router/`.

### Paso 4. Internacionalizar

1. Anadir las claves nuevas a TODOS los catalogos con el mismo anidamiento en `src/assets/i18n/`.
2. Consumir con el mecanismo de traduccion definido en el proyecto.
3. Si el catalogo tipado lo exige, actualizar el tipo de traducciones.

### Paso 5. Specs (obligatorios)- Spec junto al codigo: `src/<ruta>/<nombre>.spec.ts` (Jest + jest-preset-angular, jsdom).
- Cubrir: creacion, render del template y casos limite relevantes.
- El spec respeta la misma estructura en capas del codigo que prueba.
- Ejecutar solo lo afectado: `npm test -- <patron>`.

### Paso 6. Documentar con JSDoc

- Bloque JSDoc en todo export publico: `@description`, `@author Steveen Cues`, `@version`, y `@param` / `@returns` cuando aplique (sin tipos inline).
- La descripcion solo admite letras (con acentos espanoles), numeros, espacios y puntuacion basica (`. , ; : ( ) -`); sin emojis ni simbolos.

### Paso 7. Validar antes de terminar

```bash
npm run lint && npx tsc -p tsconfig.app.json --noEmit && npm test && npm run build
```

## Regla de Git (obligatoria)

El agente NUNCA ejecuta `git commit`, `git push`, `git merge`, `git rebase` ni comandos que modifiquen el historial o el remoto. Al terminar, deja los cambios en el working tree, muestra `git status` y sugiere el comando de commit.

## Convencion de commit sugerida

| Tipo de cambio | Formato | Ejemplo |
|---|---|---|
| CI, workflows | `ci(ambito): commit` | `ci(build): ajustar checkout del deploy` |
| Funcionalidad nueva | `feat(ambito): commit` | `feat(onboarding): agregar pantalla de bienvenida` |

## Referencias

| Recurso | Ruta |
|---|---|
| Plantillas de componente, spec y caso de uso | [patterns.md](./new-feature/patterns.md) |
| Instrucciones globales del agente | `.github/copilot-instructions.md` del repo que adopta |
| Ejemplo de pantalla enrutada | `src/app/presentation/pages/onboarding/welcome/` |
| Ejemplo de control reutilizable | `src/app/presentation/aplication/controls/404/` |