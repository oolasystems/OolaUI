# Oola UI — Technical Architecture

**Document ID:** OUI-ARCH-001  
**Version:** 1.2  
**Owner:** Oola Systems  
**Product URL:** `https://oolaui.oolasystems.com/`  
**API URL:** `https://oolaui-api.oolasystems.com/`  
**Hosting:** MilesWeb  
**Status:** Current architecture baseline; implementation and verification status distinguished below  
**Last updated:** 1 January 2027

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
---

## 15. Studio workspace architecture — expanded baseline

### 15.1 Application areas and access boundaries

Oola UI has two distinct operational contexts:

1. **Studio user workspace** — project owners and authorized collaborators create projects, customize project-level shells, design pages, manage components and inspect generated code.
2. **Platform administration** — authorized Oola UI platform administrators manage platform-wide resources such as built-in application-shell definitions and platform configuration.

These contexts must not be conflated. A platform-only action must not appear as an enabled user action merely because the frontend route is known. The backend must enforce the same role/permission boundary. Hiding a menu item is a usability measure, not an authorization control.

### 15.2 Project workspace and project ownership

The project workspace is server-backed. A project is a durable user-owned Studio resource, not merely a browser-local design session.

A project record should carry, as applicable:
- Stable project identifier and owner.
- Project name, description and project type.
- Selected language, framework and technology stack.
- Selected template/shell reference and project-specific shell configuration.
- Workspace-relative storage identifier.
- Lifecycle status and timestamps.
- Version/revision metadata where supported.

Ownership rules:
- Every list, read, update, delete, page, asset and export operation must be scoped to the authenticated user or an explicitly authorized collaborator.
- Never trust a project ID supplied by the browser as proof of ownership.
- Workspace paths must be resolved server-side from trusted identifiers; reject traversal and paths outside the project workspace root.
- Project deletion and workspace cleanup require explicit policy, confirmation and safe handling of dependent pages/assets.
- A user's project customization must not mutate a platform built-in shell definition.

The exact collaboration model is not assumed to exist. Until implemented and tested, project ownership is single-owner with no implied team sharing.

### 15.3 Shell definition versus project shell instance

Keep three concepts separate:

- **Built-in shell definition:** platform-maintained reusable starting point. It is centrally controlled and should be immutable to ordinary Studio users.
- **Custom shell definition:** a separately owned reusable shell, subject to the applicable owner/permission model.
- **Project shell configuration/instance:** the selected shell and its project-specific settings, such as enabled regions, sidebar mode, content width, padding and page-title/breadcrumb options.

When a project selects a built-in shell, it should create or store a project-level configuration/reference. It must not write custom values back into the shared built-in definition. A future shell update policy should explicitly decide whether existing projects receive updates automatically, are offered an update, or remain pinned to a version.

### 15.4 Application shell regions and layout contract

The standard region vocabulary is:
- `header`
- `left_sidebar`
- `content`
- `right_sidebar`
- `footer`

The default Studio project composition is **Header + Left Sidebar + Content + Footer**.

The content region is mandatory in a valid application shell. Header, sidebars and footer may be optional depending on the selected layout. Left and right sidebars should not both be enabled unless the selected shell definition explicitly supports a dual-sidebar layout.

Project shell options may include:
- Sidebar mode: expanded, compact/collapsed or hidden.
- Container width: fluid/full width or a defined constrained width.
- Content padding: none, compact, medium or spacious.
- Breadcrumb visibility.
- Page-title area visibility.
- Region visibility and ordering where supported.
- Responsive collapse behavior at defined breakpoints.

The backend should validate supported region combinations and option values. The frontend should not persist arbitrary unvalidated JSON as a valid shell.

### 15.5 Page Designer workspace composition

The Page Designer is an IDE-like workspace, not a normal content page. Its structural regions are:

- **Global application header:** Oola UI identity, main application navigation, account controls and global actions.
- **Designer command/menu row:** File, Edit, View, Insert, Arrange, Format, Tools, AI and Help as supported by the current release. Application Shell is a main menu destination/action, not a duplicate dropdown in the account or right toolbar.
- **Designer toolbar:** compact icon actions for document and editing operations. The toolbar must not lose or duplicate controls during responsive layout changes.
- **Mode selector:** Designer, Code and Preview, with a short visible text label beside each mode icon where icons are used. Keep the mode selector grouped at the far right of the designer toolbar.
- **Page context row:** page name, project name and viewport controls.
- **Toolbox:** searchable, categorized component/layout palette.
- **Canvas:** selected page composition with selectable elements and shell regions.
- **Workspace inspector:** Project Explorer and Properties tabs, with selection synchronized to the canvas.

The exact set of enabled commands depends on implementation. Disabled or planned actions must be visibly disabled or clearly marked as unavailable; they must not pretend to execute.

### 15.6 Page design document model

The durable page model should represent structure and properties rather than storing only rendered HTML or screenshots.

A conceptual page document contains:
- Document schema version.
- Page identity, title and metadata.
- Viewport/responsive configuration.
- Root layout and shell-region references.
- Ordered component nodes.
- Stable node identifiers.
- Component type and component schema/version.
- Parent/child relationships.
- Typed properties and style/token references.
- Optional interaction/behavior declarations.
- Accessibility metadata.
- Asset references.
- Revision and save metadata.

Each node must have a stable ID so that selection, inspector editing, reordering, undo/redo, diffing and regeneration can target the correct element. Validate node types, property types, nesting rules, maximum depth and references before saving or rendering.

The current UI palette includes layout and content categories. The definitive catalogue should be derived from the implemented component registry rather than maintained as a second, drifting list in documentation.

### 15.7 Editor state and persistence boundaries

Separate transient editor state from durable project data.

**Transient state** may include:
- Current selection.
- Open inspector tab.
- Toolbox search/category.
- Zoom and temporary viewport selection.
- Open panels and local interaction state.
- Unsaved undo/redo history.

**Durable state** includes:
- Page structure and properties.
- Page metadata.
- Project shell configuration.
- Reusable project-owned assets and components when supported.
- Saved revisions.

A save indicator must distinguish saved, saving, unsaved, failed and conflict states. Do not display “Saved” until the API confirms persistence. If autosave is introduced, define debounce, retry, conflict and recovery behavior. Do not silently discard unsaved edits when switching Designer/Code/Preview or navigating away.

### 15.8 Theme and appearance architecture

The application appearance setting and a project's generated application-shell theme are separate concerns.

- **Platform appearance:** controls Oola UI Studio chrome and workspace surfaces.
- **Project design tokens/themes:** control the application being designed.
- **Shell preview appearance:** renders the selected project shell using project design values and must not inherit platform colours accidentally.

Use semantic theme tokens such as:
- `app-bg`, `surface`, `surface-raised`, `surface-muted`
- `text-primary`, `text-secondary`, `text-muted`
- `border-subtle`, `border-strong`
- `accent`, `accent-hover`, `focus-ring`
- `success`, `warning`, `danger`, `info`

Every shared component and editor subview must consume semantic tokens. Avoid hard-coded dark/light backgrounds in shared components. Theme switching must not invert text and surface roles, leave fixed-dark islands, or produce low-contrast controls. Theme selection should be consistent across the top navigation, project pages, wizard, shell preview, toolbox, canvas, inspector and Code view.

### 15.9 Account menu and profile management

The authenticated account menu should consistently expose the following actions where enabled:
1. **My Profile** — view and update permitted profile information.
2. **Change Password** — verify current credentials or approved re-authentication and update password securely.
3. **Change Profile Photo** — select, validate, upload and display a profile image.
4. **Sign Out** — revoke the current API token and clear client authentication state.

Remove Profile Photo may be offered as a secondary action only when a photo exists and the product decision includes it. It is not a substitute for the four core actions above.

The menu should show the user's display name, email and role/description. The avatar should use the stored image when available and initials as a fallback. Keyboard focus, escape-to-close, outside-click behavior and accessible labels are required. Each action must have a real route/dialog/API workflow; do not ship inert menu items.

### 15.10 Code and preview boundaries

The Code view is an inspection/generation surface. If it is read-only, label it clearly. Generated code should be derived from the saved or current validated page model and should not be represented as an editable source project unless source editing and round-trip parsing are implemented.

Preview should render the design model through a restricted renderer or isolated origin. Never execute arbitrary user-generated code within the authenticated Studio origin. Code generation and build validation remain separate from canvas rendering.

---

## 16. API and data contracts to keep explicit

The following are architectural contracts to document and test as their corresponding endpoints become available:

| Area | Contract requirements |
|---|---|
| Projects | List, create, show, update and delete with owner scope and validation |
| Project shell | Read/update project-level shell configuration; validate region and option values |
| Templates | Search, pagination, detail, create/update and ownership/system-template rules |
| Pages | CRUD, ordering, page-document validation, revision/save semantics |
| Profile | Read/update safe profile fields; never accept privileged role changes from profile form |
| Password | Current-password/re-authentication policy, strong validation, token/session policy |
| Profile photo | MIME/content validation, size limit, safe storage, replacement and removal |
| Platform shells | Platform-admin-only list/manage/publish operations; protect built-in definitions |
| Assets | Owner-scoped upload/read/delete and safe path handling |

For each endpoint record the route, HTTP method, request/response schema, authorization policy, validation rules, error contract and automated test reference. Do not infer endpoint availability from a frontend control.

## 17. Quality attributes and non-functional requirements

- **Contrast:** normal text should meet WCAG 2.2 AA contrast targets; large text and UI controls must also be checked.
- **Responsive editor:** desktop is the primary editing target; tablet/mobile should use deliberate panel collapse/drawer behavior.
- **Performance:** avoid rendering the entire component tree on every property keystroke; use stable IDs and scoped updates.
- **Reliability:** failed saves preserve local edits and provide retry/recovery.
- **Security:** project ownership, file validation and server-side permission checks are mandatory.
- **Portability:** design documents and exported assets should use stable, documented formats.
- **Maintainability:** one canonical theme token source and one component registry should drive UI and documentation.
- **Observability:** capture actionable errors without logging tokens, passwords or private design payloads unnecessarily.

## 18. Architecture verification checklist

- [ ] Platform administrator routes and APIs enforce platform-level permissions.
- [ ] Ordinary users cannot edit built-in shell definitions.
- [ ] Project shell customization is stored independently from shell definitions.
- [ ] Content region is validated as required.
- [ ] Page document schema is versioned and validated.
- [ ] Node IDs remain stable through edits and reloads.
- [ ] Save state reflects API persistence accurately.
- [ ] Designer, Code and Preview operate on the same page identity.
- [ ] Platform theme and project design theme are isolated.
- [ ] All shared surfaces use semantic theme tokens.
- [ ] Profile menu actions are wired to real workflows.
- [ ] Uploads and workspace paths are owner-scoped and validated.
