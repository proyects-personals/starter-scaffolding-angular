# StarterScaffoldingAngular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

**Requisitos:** Node.js `^22.22.3` (o `>=24.15` / `>=26`) y npm `>=8`.

## Development server

To start a local development server, run:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with [Jest](https://jestjs.io/) and [jest-preset-angular](https://thymikee.github.io/jest-preset-angular/), use the following command:

```bash
npm test
```

To run tests with coverage:

```bash
npm run test:coverage
```

## Linting and formatting

```bash
npm run lint        # ESLint + Angular templates
npm run format      # Prettier (write)
npm run format:check
```

## Deployment (GitHub Pages)

The site deploys automatically via GitHub Actions:

- `main` → https://proyects-personals.github.io/starter-scaffolding-angular/
- `develop` → https://proyects-personals.github.io/starter-scaffolding-angular/preview/

> **Nota:** la primera vez hay que habilitar GitHub Pages en *Settings → Pages → Source: GitHub Actions*.

## CI/CD

| Workflow | Disparador | Qué hace |
|---|---|---|
| `deploy.yml` | push/PR a `main`/`develop` | Compilación de producción |
| `lint.yml` | push/PR a `main`/`develop` | ESLint + Prettier |
| `test.yml` | push/PR a `main`/`develop` | Type-check + tests con cobertura |
| `security.yml` | push/PR a `main`/`develop` | `npm audit` + paquetes desactualizados |
| `commitlint.yml` | PR | Valida mensajes Conventional Commits |
| `pr-labels.yml` | PR | Aplica etiquetas automáticamente |
| `auto-pr.yml` | PR | Actualiza título, descripción y checklist del PR |
| `deploy-main.yml` | push a `main` | Publica el sitio en GitHub Pages |
| `deploy-develop.yml` | push a `develop` | Publica el preview en GitHub Pages |
| `version-bump.yml` | push a `main` | Bump semántico de `package.json` |
| `release.yml` | push a `main` | Semantic release (requiere config) |
| `pr-lint.yml` | tras auto-pr | Valida el título del PR |

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
