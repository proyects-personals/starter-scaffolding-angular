---
name: module-structure
description: "Use when: creating or refactoring a feature module in the presentation layer of this Angular scaffold, adding a new page, route or section, writing or moving tests, or deciding where constants, data, services, interfaces, types, utils, components and spec files belong."
---

# Module Structure

Every feature is a self-contained module folder directly under
`src/app/presentation/` (NO `modules/` wrapper folder) with its own routes,
pages and controls. The root `app.routes.ts` only loads feature modules with
`loadChildren`; it never declares page routes directly. Every spec lives
next to the file it tests (Angular convention).

## Mandatory presentation tree

```text
src/app/presentation/
	app.config.ts                (root providers: zoneless, error listeners)
	app.routes.ts                (ONLY loadChildren to feature folders)
	presentation.component.ts    (root shell: renders <router-outlet />)
	presentation.component.spec.ts
	index.ts                     (barrel: config, routes, root component, features)
	<feature>/                   (one folder per feature: welcome, errors, ...)
		<feature>.routes.ts      (module routes, exported as <FEATURE>_ROUTES)
		pages/                   (routed screens of this feature)
			<name>-screen.component.ts    (standalone)
			<name>-screen.component.html
			<name>-screen.component.scss  (only if needed)
			index.ts                      (barrel of pages)
		controls/                (reusable widgets of this feature, if any)
			<control>/
				<control>.component.ts    (standalone, selector app-*)
				<control>.component.html
				index.ts
		index.ts                 (barrel: routes constant)
```

Current features: `welcome/` (landing, route `/bienvenidos`) and `errors/`
(404 page, route `/errors/404`).

## Routing: parent loads features, feature owns its pages

The root `app.routes.ts` NEVER declares page routes. It only maps feature
prefixes to feature routes with `loadChildren`:

```ts
// app.routes.ts (root)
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
```

Each feature owns its full route table and lazy-loads its own pages with
`loadComponent`:

```ts
// welcome/welcome.routes.ts
export const WELCOME_ROUTES: Routes = [
  {
    path: APP_ROUTES.WELCOME, // 'bienvenidos' -> final url /bienvenidos
    loadComponent: () => import('./pages').then((m) => m.WelcomeComponent),
  },
  {
    path: '',
    redirectTo: APP_ROUTES.WELCOME,
    pathMatch: 'full',
  },
];
```

Rules:

- Route constants live ONLY in `@domain/constants/router` (`APP_ROUTES`);
  never hardcode path strings in routes or templates.
- The feature routes file exports a `SCREAMING_SNAKE_ROUTES` constant; the
  root imports it through the feature barrel
  (`import('./welcome').then(m => m.WELCOME_ROUTES)`).
- Inside a feature, lazy pages use relative imports (`./pages`); never the
  layer alias for intra-feature files.
- Route paths compose: root prefix (`errors`) + feature route (`404`) =
  `/errors/404`.

## Creating a new feature module (checklist)

1. Create `src/app/presentation/<feature>/` with `pages/` and (if needed)
   `controls/`.
2. Write the screens as standalone components with `*.spec.ts` next to them.
3. Create `<feature>.routes.ts` exporting `<FEATURE>_ROUTES` with
   `loadComponent` per page and a `''` redirect if the feature has a landing.
4. Create the feature barrel `index.ts` exporting the routes constant.
5. Register the feature in `app.routes.ts` with `loadChildren` (and the
   `**` fallback if it owns the 404 flow).
6. Add the route path to `APP_ROUTES` in `@domain/constants/router` if it is
   a navigable route.
7. Export the feature from the `presentation/index.ts` barrel.
8. Run `npm run lint`, `npx tsc -p tsconfig.app.json --noEmit`, `npm test`
   and `npm run build`.

## One export per file (all layers)

Every `.ts` file holds ONLY its main export. This applies to the
presentation layers too:

- **pages/<name>-screen.component.ts**: ONLY the component class. No
  business logic, no inline data arrays, no interfaces, no constants, no
  helper functions. Reusable logic lives in services (`@application`),
  static data in `@domain/constants` and input types in `@domain`.
- **controls/**: ONLY the section component. Interfaces, constants and
  helpers go to `@domain` (types, constants) or `@application` (helpers);
  the component imports them through the layer barrel and holds nothing
  else but its class.
- Interfaces, constants and loose functions declared inside a component
  file are forbidden: move them to the layer where they belong and import
  them through the barrel with inline `type`.

## Mandatory layer tree for external APIs (Clean Architecture)

When creating an integration with an external API (e.g. analytics), follow
the dedicated skill `.github/skills/api-clean-architecture/SKILL.md`.
Summary: dependency direction `infrastructure -> application -> domain`;
every `.ts` file holds ONLY its main export (interfaces/contracts and
constants live in `@domain`, loose helpers in `application/common/utils`);
one import per alias with inline `type`; configuration is injected with
`InjectionToken` providers declared in `app.config.ts` (never read
`environment` directly from domain or application layers).

## Mandatory spec tree (next to the source)

```text
src/app/presentation/<feature>/
	pages/<name>-screen.component.spec.ts
	controls/<control>/
		<control>.component.spec.ts
```

- Use `TestBed.configureTestingModule({ imports: [Component], providers: [...] })`
  with the standalone imports the component needs.
- For routed screens, provide `provideRouter([])` (see
  `presentation.component.spec.ts`).
- Run a single suite with `npm test -- <name>.component`.

## Rules

1. **Barrels everywhere**: every feature folder has an `index.ts`; components
   and routes are re-exported with an explicit name.
2. **Barrel-only module alias, one import per file**: cross-layer imports
   use the bare alias (`@presentation`, `@domain`, `@application`); never
   with sub-paths (`@presentation/welcome/...` is forbidden) and never with
   two statements: value and type specifiers merge into ONE import using
   inline `type` (`import { A, type B } from "@domain"`). Inside its own
   feature, a file uses relative sibling paths (`./pages`, `../controls`).
3. **Import direction**: `presentation -> application -> domain`;
   `application` never imports from `presentation`; `domain` never imports
   from `application` or `presentation`. Features never import from other
   features; shared widgets go to a `shared/` feature folder if needed.
4. **State ownership**: shared state lives in services inside
   `@application` (injectable, provided in `app.config.ts` or by the
   component that owns it); screens compose and pass data down via inputs.
5. **One export per file (all layers)**: every `.ts` holds ONLY its main
   export. Never declare interfaces, types, constants or loose functions
   inside a component, service or screen file: move them to the layer where
   they belong and import them through the barrel with inline `type`.
6. **Types**: component input/output types live in `@domain` (models or
   interfaces); data shapes live in `@domain/models`.
7. **Data**: static catalogs and route constants live in `@domain/constants`
   (see `router.constant.ts`); never inline them in components.
8. **Standalone implicito y signals**: NO escribir `standalone: true` (en
   Angular 22 es el default y el CLI oficial ya no lo genera); cada
   componente declara `imports: [...]` explicito; no `NgModule`, no
   `declarations`. Todo el estado usa signals (`signal`, `computed`,
   `input`, `input.required`, `output()`, `model()`); prohibidos
   `@Input()`/`@Output()` legacy y propiedades mutables sin signal.
   Templates usan el built-in control flow (`@if`, `@for`).
9. **UI stack**: styling with Tailwind 4 utilities + DaisyUI components
   (`btn`, `card`, `modal`, `dropdown`); build widgets with DaisyUI or custom
   CSS. Do not add licensed UI libraries (PrimeNG, Kendo, etc.).
10. **ChangeDetectionStrategy: OnPush es el default**: en Angular 22 no se
   escribe `changeDetection` (OnPush = 0 es el default del framework; el CLI
   no lo genera). Nunca usar `ChangeDetectionStrategy.Default` ni `Eager`;
   el estado en signals + inputs disparan el render en zoneless.
11. **Imagenes responsables**: todo `<img>` lleva `ngSrc`/`ngOptimizedImage`
   (Angular Image directive) o como minimo `width`/`height` + `alt`
   descriptivo + `loading="lazy"` fuera del hero; el hero usa
   `priority`. Enforced por `@angular-eslint/template/alt-text` y la regla
   de accesibilidad del template.
12. **Quality gates**: `npm run lint`, `npx tsc -p tsconfig.app.json
   --noEmit`, `npm test` and `npm run build` must pass.
13. **Dependencies install with `npm install` (never `npm ci`)**: the repo
    does NOT commit `package-lock.json` (it is gitignored), so `npm ci`
    fails without a lockfile. Never commit or regenerate
    `package-lock.json`.