---
name: api-clean-architecture
description: "Use when: creating or refactoring an integration with an external API (analytics, REST services, storage providers, payment gateways) in the domain, application or infrastructure layers, deciding where interfaces, constants, utilities, mappers, use cases, interactors, repositories or adapters belong, or wiring a presentation component to consume an application interactor."
---

# API Clean Architecture

Every integration with an external API follows the same layered tree.
Dependency direction is strict: `infrastructure -> application -> domain`.
Presentation never imports infrastructure directly except to compose the
concrete adapter once, in the component or provider that owns the wiring.

## One export per file

Every `.ts` file holds ONLY its main export. Never declare inside an
adapter, interactor, repository, usecase or mapper file:

- interfaces or type contracts -> they belong to `@domain` (imported).
- constants -> they belong to `@domain/constants` (imported).
- loose helper functions -> they belong to `application/common/utils`.

## Mandatory layer tree

```text
src/app/domain/
	models/            (<api>.models.ts: domain models + DTOs, index.ts)
	interfaces/        (<api>-provider.interface.ts: port, index.ts)
	constants/         (<api>.constants.ts: domain constants, index.ts)
	index.ts           (barrel: models, interfaces, constants)

src/app/application/
	adapter/
		contracts/     (<api>-adapter.contract.ts: abstract adapter, index.ts)
		index.ts
	repository/
		contracts/     (<api>-repository.contract.ts: abstract repository, index.ts)
		implementations/ (<api>.repository.ts: concrete repository, index.ts)
		index.ts
	usecase/           (<api>.use-case.ts: use case interface, index.ts)
	mappers/           (<api>-event.mapper.ts: domain -> DTO mapper, index.ts)
	interactor/
		contracts/     (<api>-interactor.contract.ts, index.ts)
		implementations/ (<api>.interactor.ts: orchestrates mapper + repository, index.ts)
		index.ts
	common/
		services/      (<api>.service.ts: injectable facade, index.ts)
		utils/         (<api>.utils.ts: loose helper functions, index.ts)
		index.ts
	index.ts           (barrel: adapter, common, interactor, mappers, repository, usecase)

src/app/infrastructure/
	adapter/
		implementations/
			<api>/     (<provider>.adapter.ts: concrete adapter, index.ts)
			index.ts
		index.ts
	index.ts
```

## Layer responsibilities

1. **domain**: models, DTOs, the provider port (`interfaces/`) and domain
   constants. Knows nothing about any layer.
2. **application/adapter/contracts**: the ABSTRACT adapter class. Holds the
   shared state machine (initialization, consent) and declares the abstract
   methods each concrete provider implements.
3. **application/repository**: abstract contract in `contracts/`, concrete
   implementation in `implementations/` delegating to the adapter contract.
4. **application/usecase**: the business operations interface.
5. **application/mappers**: transforms domain models into transport DTOs
   (sanitizing, renaming, validating). Returns null for unpublishable data.
6. **application/interactor**: contracts in `contracts/`, orchestration in
   `implementations/`. Injects the repository contract and the mapper.
7. **application/common/services**: the injectable facade for presentation.
   Injects the repository contract, builds the interactor and exposes
   consent + tracking actions. Configuration values arrive via injection
   tokens.
8. **application/common/utils**: loose helper functions used by adapters or
   interactors (global scope readers, type guards, formatters).
9. **infrastructure/adapter/implementations/<api>**: the concrete adapter.
   Extends the abstract contract and talks to the real provider (gtag.js,
   fetch, SDK). Imports constants/models from `@domain` and helpers from
   `application/common/utils`.

## Import rules

1. **One import per alias**: value and type specifiers merge into ONE
   import using inline `type` (`import { A, type B } from "@application"`).
   Never two import statements from the same module.
2. **Barrel-only alias**: consumers import from the bare alias
   (`@domain`, `@application`, `@infrastructure`); sub-paths like
   `@application/interactor` are forbidden outside the layer's own barrels.
   Inside the same layer, relative sibling paths are allowed
   (`../contracts`, `../../mappers`).
3. **Register the aliases** (bare + sub-path) in `tsconfig.json` and
   `vite.config.ts` when creating a layer (see `@domain`, `@application`,
   `@infrastructure`).
4. **No `environment` imports inside the layers**: domain and application
   must stay environment-agnostic. Read environment values once in
   `app.config.ts` (or `main.ts`) and provide them with an `InjectionToken`;
   concrete adapters in `@infrastructure` may read `environment` directly.

## Wiring example (analytics)

```ts
// src/environments/environment.ts
export const environment = {
  production: false,
  analyticsKey: "",
};

// src/app/presentation/app.config.ts: provide the token once
export const ANALYTICS_KEY = new InjectionToken<string>("ANALYTICS_KEY");

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: ANALYTICS_KEY, useValue: environment.analyticsKey },
  ],
};

// application/common/services: injectable facade
@Injectable({ providedIn: "root" })
export class AnalyticsService {
  private readonly interactor: AnalyticsInteractor;

  constructor(
    repository: AnalyticsRepository,
    @inject(ANALYTICS_KEY) private readonly measurementId: string,
  ) {
    this.interactor = new AnalyticsInteractor(repository);
  }

  trackEvent(name: string): void {
    this.interactor.trackEvent({ name, measurementId: this.measurementId });
  }
}
```

Environment rules:
1. Every API configuration value lives in `src/environments/environment.ts`
   (and `environment.prod.ts` for production, replaced via
   `fileReplacements` in `angular.json`).
2. `app.config.ts` reads the value once and provides it through an
   `InjectionToken`; domain and application never read `environment`.
3. An empty or missing value must leave the integration inactive, never
   crash the app.

## Quality gates

`npm run lint`, `npx tsc -p tsconfig.app.json --noEmit`, `npm test` and
`npm run build` must pass. Event names used by presentation are declared
as constants in `@domain/constants`.