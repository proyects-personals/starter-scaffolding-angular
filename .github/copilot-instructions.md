# Project Guidelines — starter-scaffolding-angular

Scaffold de Angular 22 (standalone, zoneless) con Vite (@angular/build), Jest + jest-preset-angular, y UI con **Tailwind 4 + DaisyUI 5** (ambos MIT, sin licencias ni keys). El agente **NUNCA** ejecuta comandos que modifiquen el historial o el remoto.

## Reglas estrictas de Git (NO NEGOCIABLES)

El agente **NUNCA** debe ejecutar comandos que modifiquen el historial o el remoto. Prohibido:

- `git commit`, `git push`, `git merge`, `git rebase`, `git cherry-pick`
- `git tag`, `git branch -D`, `git push --force` (ni `--force-with-lease`)
- `git reset --hard`, `git checkout -- .`, `git restore .`, `git clean -fd` (destruyen trabajo)
- `gh pr create`, `gh pr merge`, `gh release create`
- Cualquier comando que modifique `origin` o el estado de otros branches

**Si esta permitido:** `git status`, `git diff`, `git log`, `git show`, `git branch` (lectura), `git add` y `git stash` solo si el usuario lo pide explicitamente. **Al terminar cambios:** deja el working tree listo, muestrale al usuario el `git status`/`git diff` y SUGIERE el comando de commit/push para que el lo ejecute. Nunca lo ejecutes por tu cuenta, ni siquiera si parece obvio que "toca commitear".

## Code Style

- TypeScript estricto (`strict`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `isolatedModules`); Angular compiler estricto (`strictTemplates`, `strictInjectionParameters`).
- Componentes standalone con `imports: [...]` explicito; sin `standalone: true` redundante ni `NgModule`. Selectores con prefijo `app` (enforced por angular-eslint). Tipado explicito en funciones publicas. **Prohibido escribir `standalone: true`**: en Angular 22 es default; solo `standalone: false` si algun dia se usa un NgModule legacy.
- **Todo estado con signals**: usa `signal`, `computed`, `input`, `input.required`, `output()` y `model()`; prohibidos `@Input()`/`@Output()` legacy y propiedades mutables sin signal. Las constantes inyectables (`APP_ROUTES`, tokens) van como `readonly` normales; la logica async actualiza signals para disparar el change detection zoneless.
- **ChangeDetectionStrategy: OnPush es el default**: en Angular 22 `OnPush = 0` es default del framework (el CLI no genera `changeDetection`); prohibido `ChangeDetectionStrategy.Default`/`Eager`.
- **Imagenes responsables**: todo `<img>` lleva `alt` descriptivo (lint), `width`/`height` para evitar CLS, y `loading="lazy"` salvo la imagen hero (que usa `priority`); con la Angular Image directive usar `ngSrc` + `NgOptimizedImage`.
- Comentarios JSDoc en espanol con `@description`, `@author Steveen Cues`, `@version` en exports publicos. La descripcion no debe contener caracteres especiales: solo letras (incluidos acentos espanoles), numeros, espacios y puntuacion basica (`. , ; : ( ) -`).
- Formato con Prettier y ESLint flat config (`eslint.config.mjs` con typescript-eslint type-checked + angular-eslint); runner: `npm run lint` / `npm run lint:fix`.
- **Todo lo que se cree debe ser responsive con Tailwind 4 + DaisyUI**: usa las variantes de breakpoint (`sm:`, `md:`, `lg:`, `xl:`) y los componentes/tokens de DaisyUI (`btn`, `card`, `modal`, `dropdown`, `toast`, `bg-base-100`, `text-base-content`) en cada componente o vista nueva. Los estilos globales y los tokens `@theme` viven en `src/styles.scss` (DaisyUI se registra con `@plugin 'daisyui'`); los de componente en `.<nombre>.component.scss`. El modo oscuro usa la clase `.app-dark` en `<html>` (variante `dark` definida en `styles.scss`). **NO instales PrimeNG ni otras librerías de UI**: el stack es solo Tailwind + DaisyUI (MIT, sin licencias ni keys); cualquier widget se construye con DaisyUI o CSS propio.
- **Imports con alias de barril, uno solo por archivo**: alias registrados en `tsconfig.json` y `vite.config.ts` (`@` → `src/`, `@domain`, `@application`, `@infrastructure`, `@presentation`, `@assets`, `@i18n`). Importa exports nombrados del alias desnudo; prohibido sub-rutas (`@domain/models/...`) y prohibido duplicar el import: valores y tipos se fusionan en UN import con `type` en linea (`import { A, type B } from "@domain"`). Los barriles (`index.ts`) re-exportan todo lo publico. Solo los barriles usan rutas hermanas (`./X`).

## Architecture

Estructura en `src/` inspirada en Clean Architecture con alias definidos en `tsconfig.json` y `vite.config.ts`. **Todo cambio debe respetar esta estructura**: la UI en presentation, la logica de negocio en sus capas, los textos en i18n y los estilos con Tailwind + DaisyUI (responsive obligatorio: `sm:`, `md:`, `lg:`, `xl:`).

- `@presentation` → `src/app/presentation/`: componentes Angular standalone. El componente raiz `Presentation` solo resuelve `app.config.ts` y renderiza `router-outlet`. Cada archivo lleva SOLO su export principal: el componente declara selector, imports, template y estilos; la logica reutilizable va a servicios en `@application`, los tipos a `@domain` y los datos estaticos a `@domain/constants`. Nunca declarar interfaces, types, constantes ni funciones sueltas dentro de componentes: se mueven a la capa que corresponda y se importan por el barril con `type` en linea.
- **Features en `presentation/<feature>/`** (sin carpeta `modules/`): cada feature es autocontenida con `pages/` (pantallas enrutadas), `controls/` (widgets reutilizables de la feature) y `<feature>.routes.ts` que exporta `<FEATURE>_ROUTES`. Ejemplos: `presentation/welcome/` (landing) y `presentation/errors/` (404). Detalle completo en la skill `module-structure`.
- **Routing en dos niveles**: `app.routes.ts` SOLO carga features con `loadChildren` (nunca declara rutas de paginas); cada feature carga sus paginas con `loadComponent` en su propio `<feature>.routes.ts`. Las constantes de rutas viven SOLO en `@domain/constants/router` (`APP_ROUTES`); prohibido hardcodear paths en rutas o templates. Una feature nunca importa de otra feature; widgets compartidos van a una feature `shared/`.
- **Capas obligatorias al crear integraciones con APIs externas**: sigue la skill `api-clean-architecture`. Cada `.ts` lleva SOLO su export principal: interfaces/contratos y constantes en `@domain` (se importan), funciones utilitarias en `application/common/utils`; nunca interfaces, constantes ni funciones sueltas dentro de adapter, interactor, repository o usecase. `@domain` → `models/`, `interfaces/`, `constants/`; `@application` → `adapter/contracts/`, `repository/contracts|implementations/`, `usecase/`, `mappers/`, `interactor/contracts|implementations/`, `common/services/`, `common/utils/`; `@infrastructure` → `adapter/implementations/<api>/`. Direccion `infrastructure -> application -> domain`; presentation consume el interactor via `InjectionToken` en `app.config.ts` (providers).
- **Variables de entorno de APIs**: usa `src/environments/environment.ts` y `environment.prod.ts` (fileReplacements en `angular.json`); `set-env.cjs` genera el prod desde variables de entorno en deploy. Las capas reciben configuracion por inyeccion (tokens), nunca importan `environment` desde domain/application.
- `@assets` → `src/assets/`: recursos estaticos e i18n.
- `@i18n` → `src/assets/i18n/`: catalogos de traduccion; toda cadena visible pasa por el mecanismo de traduccion definido; si agregas texto nuevo, añadelo a todos los idiomas del catalogo.

## Tests y QA obligatorio

- **Jest + jest-preset-angular** (jsdom). Config en `jest.config.js` (mapea los alias `@domain`, `@application`, etc.) y `src/setup-jest.ts` (TestBed zoneless, sin zone.js).
- **Tests junto al codigo**: cada componente/servicio lleva su `*.spec.ts` en la misma carpeta (convencion Angular). Usa `TestBed.configureTestingModule` con los imports standalone necesarios; para rutas, `provideRouter([])`. Ejecutar solo lo afectado: `npm test -- presentation.component`.
- **QA en navegador (SIEMPRE tras cambios de UI)**, ademas de `lint`, type-check y `npm test`, con `npm start` + browser:
  1. **Flujos completos**: ejercita el camino del usuario (rutas, navegacion, 404), no solo el render.
  2. **Responsive**: verifica 320, 390, 768, 1024 y 1440 px sin overflow horizontal (`scrollWidth <= clientWidth`); localiza el culpable y corrigelo en el codigo, no a mano en el DOM.
  3. **Consola limpia**: cero errores de consola y cero imagenes rotas (`naturalWidth === 0`).
  4. **Accesibilidad basica**: navega por teclado los controles nuevos y revisa etiquetas aria.
  5. Arregla los bugs encontrados antes de cerrar la tarea; un cambio de UI sin QA en navegador no esta terminado.

## Build and Test

```bash
npm start            # ng serve (dev server)
npm run build        # ng build (produccion; usa environments.prod via fileReplacements)
npm test             # Jest + jest-preset-angular (jsdom)
npm run lint         # ng lint (angular-eslint + typescript-eslint)
npm run lint:fix     # lint --fix + prettier --write
npm run format       # prettier --write
npm run format:check # prettier --check
npx tsc -p tsconfig.app.json --noEmit    # type-check de la app
npx tsc -p tsconfig.spec.json --noEmit   # type-check de los tests
```

## Conventions

- **Terminal**: usa sintaxis compatible con PowerShell 5.1/7 en este entorno Windows; evita operadores exclusivos de PowerShell 7 cuando el destino sea otra shell.
- Commits: Conventional Commits (validado por commitlint + husky `commit-msg`; PR titles tambien validados). **El agente no ejecuta commit ni push** — ver la regla de arriba. Pre-commit: ESLint + Prettier via lint-staged.
- CI en `.github/workflows/`: workflow por concern (lint, test, build, commitlint, security, deploy, pr-lint, auto-pr, version-bump) en push/PR a `main`/`develop`. Deploy a GitHub Pages desde `main` (`/`) y `develop` (`/preview/`).
- `coverage/` y `dist/` son artefactos generados; no editarlos a mano. **Node**: requiere `^22.22.3` o superior (requisito de Angular 22); npm `>=8`.
- **Dependencias**: el repo **NO versiona `package-lock.json`** (esta en `.gitignore`); instala siempre con `npm install` (nunca `npm ci`, no hay lockfile que instalar). **Node**: requiere `^22.22.3` o superior (requisito de Angular 22); npm `>=8`.

## Skills y gobierno (directorio `.github`)

- **Antes de responder o editar nada**, revisa si existe una skill aplicable en `.github/skills/<nombre>/SKILL.md`. Si aplica, invocala con el tool `skill` ANTES de tu primera accion. No la resumas ni la ignores.
- `ops-lifecycle`: SIEMPRE que toques `.ops/`, `PROGRESS.md`, handoff, REQ, BL, IMPL, QT, DEC, RSK, BUG, VULN, RUN, MIG, REL, releases, planes o specs.
- `new-feature` y `new-theme`: plantillas en `.github/skills/ops-lifecycle/reference/template/`; instalarlas copiandolas a `.github/skills/new-feature/` y `.github/skills/new-theme/` al adoptarlas.
- `module-structure` (modulos de features y routing) y `api-clean-architecture` (integraciones con APIs externas en `@domain`/`@application`/`@infrastructure`): SIEMPRE al crear o refactorizar en esas areas.
- **Workflows de PR**: al modificar flujos, conserva auto-pr, pr-labels y pr-lint sin duplicar validaciones; los nombres de job deben coincidir con `CI_CHECK_NAMES` de `auto-pr.yml`. Guia completa: `.github/README.md`.