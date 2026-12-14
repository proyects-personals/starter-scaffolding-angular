# Guia de `.github`

Este directorio centraliza la configuracion del repositorio: automatizacion (CI/CD), instruccion del agente de IA, gobierno del ciclo de vida (`ops-lifecycle`), utilidades de validacion y el pipeline de calidad local.

## Requisitos del proyecto

| Herramienta | Version            | Uso                                        |
| ----------- | ------------------ | ------------------------------------------ |
| Node.js     | ^22.22.3 o >=24.15 | Runtime de build, tests y CI (Angular 22). |
| npm         | >=8                | Gestion de dependencias (lockfile versionado). |
| GitHub      | Actions + Pages    | CI/CD y deploy automatico.                 |

## Stack de UI

| Libreria   | Version | Licencia | Rol                                                                        |
| ---------- | ------- | -------- | -------------------------------------------------------------------------- |
| Tailwind 4 | 4.3.x   | MIT      | Utilidades responsive y tokens `@theme` en `src/styles.scss`.               |
| DaisyUI 5  | 5.8.x   | MIT      | Capa de componentes (`btn`, `card`, `modal`, `dropdown`) sobre Tailwind.    |

El modo oscuro usa el selector `.app-dark` en `<html>` (variante `dark` de Tailwind definida en `styles.scss`). El stack es solo Tailwind + DaisyUI: sin PrimeNG ni otras librerias de UI con licencia.

## Estructura

```
.github/
├── README.md                  # Esta guia
├── LICENSE                    # Licencia MIT de este directorio
├── copilot-instructions.md    # Instrucciones globales del agente (siempre activas)
├── workflows/                 # GitHub Actions (CI/CD)
│   ├── lint.yml               # ESLint (angular-eslint) + Prettier
│   ├── test.yml               # Type-check (app y spec) + Jest con cobertura
│   ├── deploy.yml             # Build de produccion (verificacion)
│   ├── security.yml           # npm audit + paquetes desactualizados
│   ├── deploy-main.yml        # GitHub Pages desde main (produccion en /)
│   ├── deploy-develop.yml     # GitHub Pages desde develop (preview en /preview/)
│   ├── commitlint.yml         # Valida mensajes de commit
│   ├── pr-lint.yml            # Valida titulo del PR
│   ├── auto-pr.yml            # Actualiza titulo, descripcion y checklist del PR
│   ├── pr-labels.yml          # Aplica etiquetas al PR
│   ├── version-bump.yml       # Auto-SemVer en main segun commits
│   ├── validate-kit.yml       # Valida el kit .github al modificarlo
│   └── release.yml            # Semantic release en push a main
├── skills/                    # Habilidades invocables del agente
│   ├── module-structure/      # Estructura de modulos de presentacion Angular
│   ├── api-clean-architecture/ # Capas para integraciones con APIs externas
│   ├── portfolio-ux-responsive-qa/ # QA de UX responsive del sitio
│   └── ops-lifecycle/
│       ├── SKILL.md           # Gobierno del ciclo de vida (formato OKF 0.2, arboles .ops)
│       └── reference/
│           ├── template/      # Plantillas de skills instalables + sus referencias
│           │   ├── SKILL.md          # Plantilla: skill new-feature
│           │   ├── SKILL-theme.md    # Plantilla: skill new-theme
│           │   ├── new-feature/patterns.md       # Plantillas de codigo
│           │   └── new-theme/theme-contract.md   # Contrato completo de tema
│           └── tree/          # Esqueletos de documentacion por arbol (.ops)
├── prompts/                   # Prompts reutilizables (invocables con /)
│   ├── quality-check.prompt.md     # Pipeline de calidad local completo
│   └── sync-translations.prompt.md # Sincroniza catalogos i18n
├── specs/                     # Especificaciones activas del proyecto
│   └── ui-kit/                # Spec de adopcion del kit de UI
└── tools/
    ├── validate-kit.mjs       # Validador del kit (enlaces, frontmatter, tokens)
    ├── validate-translations.mjs # Validador de paridad de catalogos i18n
    └── validate-workflows.cjs # Validador de sintaxis y nombres de workflows
```

## Workflows: triggers y condiciones

| Workflow         | Disparador                       | Que hace                                                            |
| ---------------- | -------------------------------- | ------------------------------------------------------------------- |
| `lint`           | push/PR a `main`, `develop`      | ESLint (angular-eslint + typescript-eslint) y Prettier check.       |
| `test`           | push/PR a `main`, `develop`      | `tsc -p` (app y spec) + Jest con cobertura.                         |
| `deploy` (build) | push/PR a `main`, `develop`      | Build de produccion y artifact de `dist/`.                          |
| `security`       | push/PR a `main`, `develop`      | `npm audit` + `npm outdated`; reporta sin bloquear.                 |
| `deploy-main`    | push a `main`, manual            | Publica main en `/` (produccion).                                   |
| `deploy-develop` | push a `develop`, manual         | Publica develop en `/preview/` (preview).                           |
| `commitlint`     | PR                               | Valida mensajes Conventional Commits.                               |
| `pr-lint`        | tras auto-pr exitoso             | Valida el titulo del PR.                                            |
| `auto-pr`        | PR (opened/synchronize/reopened) | Genera titulo y descripcion del PR con checklist de CI.             |
| `pr-labels`      | PR (opened/reopened/synchronize/edited) | Aplica etiquetas segun archivos y tipos de commit.           |
| `version-bump`   | push a `main`                    | Bump automatico de version segun tipos de commit (feat/fix/breaking). |
| `validate-kit`   | push/PR que toca `.github/**`    | Ejecuta `tools/validate-kit.mjs`.                                   |
| `release`        | push a `main`                    | Semantic release (requiere config; revisar antes de usar).          |

## Despliegues a GitHub Pages

| Ruta                                            | Rama      | Rol        |
| ----------------------------------------------- | --------- | ---------- |
| `/starter-scaffolding-angular/`                 | `main`    | Produccion. |
| `/starter-scaffolding-angular/preview/`         | `develop` | Preview.   |

- Push a `main` dispara `deploy-main.yml`: build con `--base-href "/starter-scaffolding-angular/"` y publicacion via `actions/deploy-pages`.
- Push a `develop` dispara `deploy-develop.yml`: build con `--base-href "/starter-scaffolding-angular/preview/"`.
- Ambos usan el entorno `github-pages` (creado en el repo) y publican el artifact del browser con `404.html` para SPA y `.nojekyll`.

Requisito de configuracion (ya aplicado): Settings → Pages → Source: **GitHub Actions**. Cada build usa `--base-href` alineado a su ruta final para que los assets resuelvan correctamente.

## Convenciones dentro de `.github`

- **Idioma**: toda la documentacion y comentarios en espanol.
- **Sin caracteres especiales** en documentacion generada: solo letras (con acentos espanoles), numeros, espacios y puntuacion basica (`. , ; : ( ) -`). Sin emojis, flechas ni simbolos decorativos.
- **Skills**: cada skill activa vive en su carpeta con `SKILL.md` (flujo conciso) y `reference/` (detalle largo). El `SKILL.md` enlaza a su `reference/` y nunca duplica contenido.
- **Plantillas de skills**: `new-feature` y `new-theme` NO son skills activas; viven en `ops-lifecycle/reference/template/` y se instalan copiandolas cuando el proyecto las necesita.
- **Workflows**: un workflow por concern, con nombre descriptivo y `concurrency` para cancelar runs redundantes. Los nombres de job coinciden con `CI_CHECK_NAMES` de `auto-pr.yml` para el checklist del PR.
- **Regla de Git**: el agente nunca ejecuta `git commit` ni `git push`; deja el working tree listo y sugiere los comandos.
- **Documentacion de codigo**: JSDoc en exports publicos, sin caracteres especiales.
- **Instalacion en CI**: `npm install --no-audit --no-fund` (el repo NO versiona `package-lock.json`; `npm ci` fallaria).

## Como usar las skills

Invocalas mencionandolas por nombre (ej. "usa la skill module-structure para...") o describiendo la tarea que cubren. El agente las detecta por su `description` en el frontmatter del `SKILL.md`.

| Skill / plantilla                      | Cuando usarla                                                                       |
| -------------------------------------- | ----------------------------------------------------------------------------------- |
| `module-structure` (activa)            | Crear o refactorizar modulos de features en `src/app/presentation/` o sus pruebas.  |
| `api-clean-architecture` (activa)      | Integraciones con APIs externas en `@domain`, `@application` o `@infrastructure`.   |
| `portfolio-ux-responsive-qa` (activa)  | QA visual y responsive del sitio desplegado.                                        |
| `ops-lifecycle` (activa)               | Gobernanza: planes, especificaciones, decisiones (DEC), releases, handoff de sesion |
| `new-feature` (plantilla)              | Instalar como skill al adoptar el flujo de features completas                       |
| `new-theme` (plantilla)                | Instalar como skill al adoptar el flujo de temas                                    |

Para instalar una plantilla como skill activa: copia `reference/template/SKILL.md` a `.github/skills/new-feature/SKILL.md` (o `SKILL-theme.md` a `.github/skills/new-theme/SKILL.md`) junto con su carpeta de referencia.

## Como usar los prompts

Ejecutalos con el comando `/` del chat (ej. `/quality-check`) o pidiendo al agente que siga el archivo `.md` correspondiente.

| Prompt              | Cuando usarlo                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `quality-check`     | Antes de abrir PR: pipeline completo local (lint, prettier, tipos, tests, build) con correccion de fallos. |
| `sync-translations` | Al agregar o modificar claves i18n: sincroniza los catalogos y detecta claves huerfanas.                   |

## Validacion del kit

Tras editar skills, prompts o su documentacion, ejecuta el validador:

```bash
node .github/tools/validate-kit.mjs
```

Comprueba: frontmatter de las skills (spec Agent Skills), ids unicos, enlaces internos rotos, tokens de proyectos ajenos, tamano del nucleo y formato del frontmatter. Debe terminar con `validacion del kit OK`. El workflow `validate-kit.yml` lo ejecuta automaticamente cuando un push o PR toca `.github/**`.

Para validar los workflows de CI tras editarlos:

```bash
node .github/tools/validate-workflows.cjs
```

## Mantenimiento

- Al agregar un workflow nuevo: actualizalo en la tabla de workflows y en el arbol de esta guia; alinea su nombre de job con `CI_CHECK_NAMES` de `auto-pr.yml`.
- Al agregar una plantilla de skill: colocala en `ops-lifecycle/reference/template/` con frontmatter OKF, enlazala desde el `SKILL.md` de `ops-lifecycle` y corre el validador del kit.
- Al cambiar secretos o triggers: documenta el cambio en las tablas de arriba.

## Licencia

El contenido de este directorio se rige por la [Licencia MIT](./LICENSE).