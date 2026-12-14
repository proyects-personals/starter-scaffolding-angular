# Scaffold UI Quality Plan

Parent specification: [spec.md](./spec.md)

## Design

Adopt a composition model where screens in `pages/` compose controls from
`aplication/controls/`, and Tailwind utilities + DaisyUI components define
spacing, typography, and widgets. Keep screen-specific layouts
content-driven, but align section spacing and heading scale across screens.

## Sequence

1. Audit existing screens and controls for duplicated markup.
2. Extract repeated patterns into reusable controls.
3. Normalize spacing and typography with Tailwind/DaisyUI utilities.
4. Run specs, lint, and build.
5. Browser-check mobile, tablet, and desktop widths; verify routing, 404
   fallback, onboarding flow, and dark mode via the `.app-dark` class.
6. Capture a performance baseline before proposing further optimizations.

## Risks

- Over-extracting controls for single-use markup adds indirection without
  value; extract only repeated or planned-reuse patterns.
- Avoid utility combinations that bypass the responsive system.

## Rollback

Revert only extracted control composition; keep the spec and QA checklist.