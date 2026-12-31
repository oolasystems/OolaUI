# Oola UI — Technical Architecture

**Document ID:** OUI-ARCH-001  
**Version:** 1.1  
**Owner:** Oola Systems  
**Product URL:** `https://oolaui.oolasystems.com/`  
**API URL:** `https://oolaui-api.oolasystems.com/`  
**Hosting:** MilesWeb  
**Status:** Current architecture baseline; implementation and verification status distinguished below  
**Last updated:** 30 December 2026

## 1. Executive summary

Oola UI is a web-based visual design and frontend code-generation platform. It is being developed as a cost-conscious Laravel modular-monolith backend with a React, TypeScript and Vite frontend. The initial product focus is the design workspace, design-system management and React frontend output. Vue and Angular output adapters and backend code generation remain future capabilities.

The current deployment has separate frontend and API subdomains on MilesWeb:

- Web application: `https://oolaui.oolasystems.com/`
- Laravel API: `https://oolaui-api.oolasystems.com/`

Local development uses the Vite development server and a locally running Laravel API. Vite environment files select the correct API endpoint for each mode, avoiding manual environment-file changes between local development and production builds.

The backend is organized around business modules, initially **Identity** and **Studio**. These are logical domain modules within one Laravel application, not independently deployed microservices. The frontend mirrors these domain boundaries under `src/modules/`.

## 2. Product goals and non-goals

### 2.1 Goals

1. Turn product ideas and visual references into editable interface designs.
2. Provide a reusable design system based on tokens, themes and components.
3. Support page and template composition in a visual Studio workspace.
4. Generate maintainable, portable frontend source code, beginning with React.
5. Keep platform UI, generated output and framework adapters separate.
6. Keep AI providers and external connectors replaceable.
7. Use a modular monolith until scale and operational needs justify service extraction.
8. Keep hosting and operating costs predictable.

### 2.2 Initial non-goals

- Independently deployed microservices or Kubernetes.
- Backend code generation in the initial release.
- Automatic deployment of generated applications.
- Execution of arbitrary generated code on the production application host.
- Native Android/iOS code generation.
- Unrestricted connector marketplace.
- Unlimited AI usage or unbounded preview compute.

## 3. Technology baseline

| Layer | Technology | Responsibility | Status |
|---|---|---|---|
| Backend | PHP / Laravel | Authentication, business rules, APIs, persistence | Implemented; production deployed |
| Database | MySQL-compatible database | Identity and Studio data | Configured; schema/feature coverage to be audited |
| Platform frontend | React + TypeScript + Vite | Login, Studio workspace, pages and design-system UI | Implemented; local and production deployment established |
| Styling | CSS and shared design styles | Platform visual system | Implemented; ongoing refinement |
| API authentication | Laravel Sanctum personal access tokens | Stateless Bearer-token API authentication | Login verified locally and against deployed API |
| Frontend tests | Vitest / React Testing Library | UI and interaction regression tests | Tooling configured; full coverage/status to be measured |
| Backend tests | Laravel test tooling / PHPUnit | API, persistence and authorization tests | Tooling configured; feature coverage to be measured |
| Source control | Git | Versioning and deployment source | In use |
| Hosting | MilesWeb | Frontend and API hosting | Both deployed |
| Build tooling | Vite / TypeScript | Type checking and production bundle | In use |

Pin dependencies through lockfiles. Upgrade framework/toolchain versions deliberately and independently of unrelated feature work.

## 4. Logical architecture

```mermaid
flowchart TB
  B[Browser] --> WEB[React + TypeScript + Vite]
  WEB -->|HTTPS JSON API / Bearer token| API[Laravel API]
  API --> ID[Identity module]
  API --> ST[Studio module]
  ID --> DB[(MySQL)]
  ST --> DB
  ST --> AS[Asset storage]
  ST --> GEN[Generation services - planned]
  GEN --> AI[Approved AI providers - planned]
  ST --> IR[Versioned design model - planned]
  IR --> RA[React output adapter - planned]
  IR -. future .-> VA[Vue adapter]
  IR -. future .-> AA[Angular adapter]
```

### 4.1 Backend module boundaries

**Identity**
- Registration and authentication.
- Login, logout and current-user identity.
- Password recovery and verification, when enabled.
- User profile and account security.
- Token issuance/revocation and authentication policies.

**Studio**
- Templates.
- Pages and page composition.
- Design token sets.
- Design tokens and token groups.
- Design themes.
- Theme-token associations and values.
- Design-token export.
- Future design canvas, assets, generation and preview capabilities.

Other platform capabilities (administration, usage, connectors, generation orchestration) should be introduced as clear domain areas when implemented. Do not create a microservice solely because a domain has a folder or namespace.

### 4.2 Frontend module boundaries

The canonical frontend organization is:

```text
src/
  app/                 # Application bootstrap, router and route paths
  components/          # Truly reusable platform UI components
  modules/
    identity/          # Login, registration and authentication UI
    studio/            # Templates, pages, tokens, themes and exports
    public/            # Public/marketing pages, if maintained in the app
  shared/
    lib/               # Cross-module infrastructure and utilities
    services/          # Shared API infrastructure and reusable service clients
    types/             # Shared contracts and cross-module types
  assets/
  styles/
  test/
```

Rules:
- `src/shared/types` is the single canonical location for types genuinely shared across modules.
- Do not maintain parallel `src/types` and `src/modules/types` directories.
- Module-private types may live next to the owning module when they are not shared; promote them to `shared/types` only when multiple modules need the same contract.
- `src/shared/services` is for reusable cross-module services and API infrastructure. Domain-specific service ownership should remain clear; do not centralize unrelated business logic merely to satisfy a folder convention.
- Service filenames follow the agreed `<entity-or-type>-service.ts` convention, for example `template-service.ts`, `page-service.ts`, `design-token-service.ts`, `design-theme-service.ts` and `auth-service.ts`.
- Components should not import another module's private implementation. Use its public exports or a shared contract.

## 5. Deployment and environment configuration

### 5.1 Production topology

- `oolaui.oolasystems.com` serves the React/Vite production build.
- `oolaui-api.oolasystems.com` serves Laravel from its `public` directory.
- HTTPS must be valid on both hostnames.
- The API must expose Laravel routes through the web-server rewrite rules.
- The frontend calls the API over HTTPS.
- Secrets remain in server-side Laravel environment configuration and must never be embedded in Vite variables.

### 5.2 Vite environment files

Use mode-specific Vite files:

**`.env.local`**
```env
VITE_API_BASE_URL=http://localhost:8000
```

**`.env.production`**
```env
VITE_API_BASE_URL=https://oolaui-api.oolasystems.com
```

Vite loads `.env.local` during local development and `.env.production` for production builds. Restart the Vite dev server after changing environment files. Vite variables are public build-time values; never put credentials, API secrets or private keys in them.

Recommended Git ignore entries:
```gitignore
.env
.env.local
.env.*.local
```

Commit `.env.example` with safe placeholders/documentation. Commit `.env.production` only if the team intentionally treats the API base URL as public non-secret configuration and repository policy permits it.

### 5.3 MilesWeb deployment checklist

Verify and record:
- PHP version and required extensions.
- Laravel document root points to the Laravel `public/` directory.
- Apache rewrite and `public/.htaccess` work.
- `routes/api.php` is deployed and API routes are registered.
- Database name, user, grants, version and backup policy.
- Storage and cache directory permissions.
- TLS certificate and full certificate chain for both subdomains.
- CORS permits the exact production frontend origin.
- PHP memory, execution, upload and request limits.
- Cron/queue/worker availability and restrictions.
- SSH/Composer/build workflow and deployment rollback process.
- Logs, backups and restore procedure.

Do not assume shared hosting supports long-running workers or isolated preview containers.

## 6. API and authentication conventions

- API prefix: `/api/v1`.
- JSON requests should send `Accept: application/json` and `Content-Type: application/json` where a body is present.
- API authentication currently uses Sanctum Bearer tokens.
- Login issues a token; authenticated requests send `Authorization: Bearer <token>`.
- Logout revokes the current token.
- Current-user endpoint returns the authenticated user.
- Current deployment is configured for stateless Bearer-token requests; do not reintroduce cookie/session CSRF requirements without an explicit architecture decision.
- CORS must allow the exact frontend origin, required methods and headers. `supports_credentials` remains `false` for the current Bearer-token approach.
- Validate input and enforce authorization on the server, not only in React.
- Standardize validation, authentication, authorization, not-found and server-error responses.
- Add pagination, filtering, rate limits, request correlation and idempotency where appropriate.

## 7. Data model and Studio domain

The Studio domain includes these named concepts:

| Entity | Responsibility |
|---|---|
| Template | Reusable starting composition or design blueprint |
| Page | A page within a project/design or template composition |
| DesignTokenSet | Named collection/scope of design tokens |
| DesignToken | Individual typed design value |
| DesignTokenGroup | Logical grouping of related tokens |
| DesignTheme | Named visual theme/variant |
| DesignThemeToken | Association between a theme and a token |
| DesignThemeTokenValue | Theme-specific value for an associated token |
| DesignTokenExport | Export definition or generated token package |

The exact database relationships, uniqueness rules, tenant/owner scope, cascade behavior, indexes and deletion semantics must be documented against the actual migrations and models before treating this table as a final schema specification.

## 8. Design model and generation pipeline

A durable design-to-code product should use a structured, versioned intermediate representation (IR), not only screenshots or prompts.

Proposed pipeline:
1. Collect prompt, image, URL, design-file or source input.
2. Normalize and validate the input.
3. Interpret pages, sections, components, tokens and constraints.
4. Present assumptions and proposed structure for user review.
5. Create a versioned design representation.
6. Render it in the Oola UI workspace.
7. Allow user edits and versioning.
8. Translate approved design data through a framework adapter.
9. Validate generated files in a safe environment.
10. Preview and export the result.

This pipeline is planned product architecture; do not mark it implemented until an end-to-end workflow and its tests demonstrate it.

## 9. Framework adapter contract

The first generated target is React. Future Vue and Angular adapters should implement equivalent capabilities through idiomatic framework output.

Conceptual contract:
- `supports(target, irVersion)`
- `generateProject(projectModel, options)`
- `generateComponent(node, context)`
- `generateTokens(theme)`
- `generateAssets(assetManifest)`
- `validateOutput(files)`
- `getDependencies(options)`

Do not enable a target in the UI until its adapter produces independently buildable output and passes its acceptance suite.

## 10. Preview and execution isolation

Generated code is untrusted. Do not execute it inside the authenticated Laravel origin or on the production shared host.

MVP-safe options:
- Render approved design data through a restricted Oola UI renderer.
- Download source and perform static validation.
- Add a separately isolated preview service only after security and cost review.

If an iframe preview is introduced, use a sandboxed origin, restrictive CSP and no privileged application cookies or tokens.

## 11. Connectors and AI

Potential connectors include uploads, Figma, GitHub, public URL references, OpenAPI and later Storybook. Each requires explicit authorization, minimum scopes, token revocation, audit logging and clear read/write disclosure.

AI provider calls must remain server-side. Provider adapters should manage model identifiers, prompt versions, timeouts, retries, structured output validation, usage accounting and provider errors. Never ship provider keys in browser bundles. Require user review before applying generated changes.

## 12. Security and operational requirements

- Enforce record ownership and authorization on every protected endpoint.
- Validate file type, size, content and storage location for uploads.
- Store secrets outside source control and browser bundles.
- Rate-limit authentication and expensive operations.
- Audit material account, design, export and connector actions.
- Back up database and user assets; periodically test restoration.
- Review dependencies and production error exposure.
- Avoid logging passwords, tokens or sensitive connector payloads.
- Separate local, test and production data/configuration.

## 13. Decisions and open items

| Decision | Current direction | Follow-up |
|---|---|---|
| Backend structure | Laravel modular monolith | Keep module boundaries explicit |
| Initial frontend output | React | Define generator acceptance tests |
| API authentication | Sanctum Bearer tokens | Verify expiry, revocation and recovery flows |
| Frontend/API hosting | Separate MilesWeb subdomains | Maintain TLS, CORS and deployment checks |
| Frontend environment | Vite mode-specific files | Ensure correct build mode in deployment |
| Shared types | `src/shared/types` as canonical shared location | Remove stale duplicate type folders |
| Service naming | `<entity>-service.ts` | Apply consistently without needless wrappers |
| Preview execution | No arbitrary production execution | Design isolated preview only if justified |
| Queue/AI execution | Not assumed on shared hosting | Verify host limits before implementation |
| Vue/Angular | Future | Do not expose until accepted |

## 14. Architecture change control

A change to module ownership, API versioning, authentication, persistence model, generated output contract, hosting topology or security boundary should update this document and the product checklist. Record the decision, reason, migration impact and verification evidence.
