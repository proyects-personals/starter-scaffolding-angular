# Scaffold UI Quality Specification

Status: In progress

## Context

The scaffold ships a minimal presentation layer (root component, one routed
screen, one 404 control) that must stay coherent as features are added. The
scaffold should demonstrate the layered composition model instead of creating
local conventions per screen.

## Goals

- Give screens a consistent structure, content width, and responsive spacing.
- Keep copy readable and wired to the i18n catalogs.
- Use Tailwind 4 utilities and DaisyUI components/tokens as the source of
  visual behavior.
- Establish repeatable specification and QA steps for future UI improvements.

## Requirements

### SCAFF-UI-REQ-01: Shared composition

Screens compose reusable controls (`aplication/controls/`) for repeated
patterns instead of copying markup between screens.

### SCAFF-UI-REQ-02: Consistent content rhythm

Related sections use a consistent vertical rhythm and readable text width.
Badges, section copy, cards, and actions have a predictable visual order.
Screen-specific layout may vary when the content requires it.

### SCAFF-UI-REQ-03: Localization and styling

All visible copy stays in the i18n catalogs when the screen uses them.
Surfaces and text use Tailwind/DaisyUI tokens; widgets are built with
DaisyUI or custom CSS; no screen-level CSS overrides imitate utilities or
components that already exist. No licensed UI libraries (PrimeNG, Kendo).

### SCAFF-UI-REQ-04: Responsive behavior

At 320, 390, 768, 1024, and 1440 CSS pixels, headings and actions remain
readable and reachable without horizontal overflow, in light and dark
renderings. The `.app-dark` class must switch every component together.

### SCAFF-UI-REQ-05: Functional regression coverage

Routing between screens, the 404 fallback, and the welcome flow continue to
work after visual changes.

### SCAFF-UI-REQ-06: Lazy routes

Screens route through `loadComponent`; no eager imports of screens in
`app.routes.ts`.

### SCAFF-UI-REQ-07: Spec coverage

Every component added to the presentation layer carries its `*.spec.ts` with
`TestBed` coverage of creation and rendering.

### SCAFF-UI-REQ-08: Evidence-based performance

Performance work starts with a measured baseline and targets an observed
bottleneck. Avoid speculative optimization and dependencies.

## Acceptance criteria

- Repeated UI patterns live in controls, not duplicated markup.
- No untranslated keys or missing catalog copy appear.
- No horizontal overflow occurs at the specified widths.
- Build, lint, and specs pass.
- Routes load lazily (`loadComponent`).
- Mobile, tablet, and desktop QA cover every screen.

## Related

- [Implementation plan](./plan.md)
- [Tasks](./tasks.md)