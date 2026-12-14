---
name: portfolio-ux-responsive-qa
description: "Use when: improving or QA testing the site UI, responsive layouts, copy alignment, mobile/tablet/desktop behavior, onboarding screens, routing flows, or visual consistency of the Angular scaffold."
---

# Site UX and Responsive QA

Improve the site as a coherent product, keeping the presentation structure
of the Angular scaffold (standalone components, routed screens, reusable
controls).

## Workflow

1. Read `.github/specs/ui-kit/spec.md`, `plan.md`, and `tasks.md`; update the
   acceptance criteria or tasks before changing the visual contract.
2. Read the relevant component (`src/app/presentation/`), its template and
   styles, plus `app.routes.ts` before changing UI.
3. Keep visible copy wired to the i18n catalogs (`src/assets/i18n/`) when the
   screen uses them. Avoid raw text duplication and verify every language of
   the catalog after adding visible text.
4. Use Tailwind 4 utilities and DaisyUI components/tokens; keep typography
   consistent with the global styles in `src/styles.scss`; do not add local
   overrides that break the visual system. Do not add licensed UI libraries
   (PrimeNG, Kendo, etc.); build widgets with DaisyUI or custom CSS.
5. Make layout and action hierarchy intentional at narrow widths first; check
   text wrapping, control reachability, section spacing, overlays, and horizontal
   overflow before polishing desktop.
6. Verify the full interaction path, not only component rendering: routing
   between screens, the 404 control, and onboarding flow (`welcome`).
7. Treat translation QA as mandatory when touching `@i18n` keys: run
   `node .github/tools/validate-translations.mjs` or `npm test`. Compare the
   language leaf-key sets and remove confirmed orphans rather than shipping
   missing or stale labels.
8. Test the configured themes or color schemes if present, verifying actual
   activation and readable, consistent surfaces, text and controls. When a
   dark mode exists, verify the `.app-dark` class toggles all components
   together.
9. Run targeted tests, `npm run lint`, and `npm run build`. Visual QA is
   mandatory on mobile and desktop: check 320 and 390 CSS pixels for mobile,
   1024 and 1440 for desktop, and 768 for tablet, with no horizontal overflow.
   Exercise at least one complete user flow on mobile and desktop.
10. For performance changes, record a baseline first, inspect build output and
    loading behavior, and optimize the measured bottleneck. Prefer lazy route
    loading (`loadComponent`) and responsive image delivery, font preconnect/
    preload only when appropriate, and `font-display: swap`; avoid speculative
    memoization or new dependencies.
11. Mark spec tasks complete only after matching test or browser evidence.
    Record newly verified, reusable findings in this skill. Keep ideas that
    still need product decisions or broader validation under improvement
    opportunities instead of treating them as established defects.

## Verified Project Learnings

- The app boots with `bootstrapApplication(Presentation, appConfig)` from
  `src/main.ts`; the root component only renders `router-outlet`.
- The UI stack is Tailwind 4 + DaisyUI 5 only (both MIT, no license keys).
  Dark mode uses the `.app-dark` class on `<html>` (the Tailwind `dark`
  variant in `styles.scss`). Do not add PrimeNG or other licensed UI
  libraries; build widgets with DaisyUI or custom CSS.
- Angular 22 arranca **zoneless por defecto** (`provideZonelessChangeDetection` en
  `app.config.ts`): no existe zone.js en el proyecto y no debe reinstalarse.
  El cambio de deteccion se dispara por signals, router y eventos de template;
  para logica async fuera de estos, usa `signal.set`/`computed` o `AfterRenderEffect`.
- Screens live in `pages/` and route lazily; the 404 uses a wildcard route
  with the `not-found-screen` control.
- Angular production builds emit to `dist/starter-scaffolding-angular/browser`;
  the deploy workflows copy `index.html` to `404.html` for SPA fallback.
- The dev server (`npm start`) serves on port 4200 by default; smoke-test
  deployments with a plain HTTP request and check for the app selector.
- Zone.js is enabled: change detection runs automatically; do not add
  `provideExperimentalZonelessChangeDetection` without a team decision.

## Improvement Opportunities

- Recheck layout against very short landscape viewports and device safe areas
  when making changes to modal dimensions or button labels.
- Consider adding a focus trap and restoring keyboard focus when overlays
  close; verify compatibility with Angular accessibility patterns first.
- Keep screenshots or browser notes tied to the exact viewport and theme so
  visual regressions can be reproduced.