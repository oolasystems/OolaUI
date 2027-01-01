# Oola UI — Product and Delivery Plan

**Document ID:** OUI-PLAN-001  
**Version:** 1.2  
**Owner:** Oola Systems  
**Status:** Working delivery roadmap; completed items require evidence  
**Last updated:** 1 January 2027

## 1. Purpose

This plan sequences Oola UI delivery from the platform foundation through the Studio design workflow and frontend code generation. It distinguishes implementation from local verification and production verification. The immediate priority is to stabilize the Identity and Studio foundations and establish reliable, persisted user journeys before expanding into AI generation, connectors or additional framework targets.

## 2. Planning principles

1. Validate the end-to-end user journey, not just the presence of screens or routes.
2. Keep Laravel as a modular monolith for the initial product.
3. Keep React/TypeScript/Vite as the Oola UI platform frontend.
4. Use one canonical shared types location: `src/shared/types`.
5. Keep module-specific business behavior within Identity and Studio.
6. Use the agreed service naming convention `<entity>-service.ts`.
7. Use Vite mode-specific environment configuration for local and production API endpoints.
8. Keep React as the first generated target; Vue and Angular follow only after adapter acceptance.
9. Never execute untrusted generated code on the production application host.
10. Record evidence for lint, tests, build, deployment and smoke tests.
11. Separate planned, implemented, locally verified and production-verified status.
12. Avoid broad refactors and feature additions in the same change unless dependencies require them.

## 3. Status model

Use these status labels consistently in this plan and `product-checklist.md`:

| Marker | Meaning |
|---|---|
| `[x]` | Complete and verified against defined acceptance criteria |
| `[~]` | Partially implemented, or implementation exists but verification is incomplete |
| `[ ]` | Not implemented / not yet verified |
| `[F]` | Future scope, deliberately excluded from the current release |
| `[B]` | Blocked by a named dependency or decision |

A feature is not `[x]` solely because a page, route, model or database table exists. End-to-end behavior, validation, authorization, persistence and relevant tests must be demonstrated. Record production evidence separately.

## 4. Delivery phases

### P0 — Product and technical baseline

**Objective:** establish product scope, repository, architecture and hosting constraints.

Scope:
- Product name, domains and DNS.
- Laravel/PHP/MySQL and React/TypeScript/Vite baseline.
- Canonical product documentation.
- Local development and deployment workflow.
- API conventions and authentication approach.
- Lint, test and production build commands.

**Current assessment:** `[~]` Baseline exists and applications are deployed. Continue to maintain hosting limits, security decisions and verified build evidence.

**Exit criteria:**
- Reproducible local setup.
- Documented environment separation.
- Production domains and TLS verified.
- Architecture and product scope approved.

### P1 — Identity and API foundation

**Objective:** deliver reliable account access and protected API behavior.

Scope:
- Laravel Identity module.
- Registration and login.
- Token issue, current-user lookup and logout/revocation.
- Password recovery and verification where included.
- Frontend Identity module and protected routing.
- Input validation, throttling, authorization and error handling.
- CORS and production deployment configuration.

**Current assessment:** `[~]` Login has been verified through Postman and browser flows against local and deployed API configurations. Do not mark the entire Identity module complete until registration, logout, current-user, token revocation, recovery/verification (if in scope), failure cases and automated tests are verified.

**Exit criteria:**
- All enabled Identity journeys pass locally and in production.
- Invalid credentials and validation errors are handled correctly.
- Token revocation and protected endpoint behavior are tested.
- No secrets or tokens are exposed in logs or source control.

### P2 — Frontend foundation and architecture

**Objective:** establish a maintainable frontend shell and module boundaries.

Scope:
- React + TypeScript + Vite.
- Application bootstrap and router.
- Identity and Studio module boundaries.
- Shared components, types, services and utilities.
- Oola UI styles and visual shell.
- Environment-specific API configuration.
- Lint, type-check, tests and production build.

**Current assessment:** `[~]` Frontend structure and lint fixes have been applied; router context and local login issues were addressed. Architecture restructuring and build fixes have been undertaken. Re-run and record current lint, tests and build after the latest source changes.

**Exit criteria:**
- No duplicate global types directories.
- Module imports follow agreed boundaries.
- No router-context runtime errors.
- Local and production builds use the correct API URL.
- Lint, tests and build pass from a clean checkout.

### P3 — Studio domain foundation

**Objective:** establish Studio entities, API contracts and usable management workflows.

Scope:
- Templates.
- Pages.
- DesignTokenSets.
- DesignTokens.
- DesignTokenGroups.
- DesignThemes.
- DesignThemeTokens.
- DesignThemeTokenValues.
- DesignTokenExports.
- Backend migrations, models, validation, authorization and APIs.
- Frontend pages, services, shared contracts and navigation.

**Current assessment:** `[~]` Studio screens and source organization have been established/refactored. Actual CRUD completeness, API integration, persistence, ownership rules and tests must be audited per entity. Do not infer full completion from a visible screen or existing database table.

**Exit criteria:**
- Each entity has documented CRUD/operation support.
- Relationships, validation and authorization are tested.
- Data persists and reloads correctly.
- Empty, loading, error and success states are handled.
- Production smoke tests pass.

### P4 — Template composition and page design

**Objective:** enable users to create and edit page compositions.

Scope:
- Template catalogue and template selection.
- Default layout: Header + Left Sidebar + Content + Footer.
- Page creation and management.
- Page designer and supported layout properties.
- Component insertion and property editing.
- Save/reopen behavior.
- Responsive preview and validation.
- Undo/redo and autosave when implemented.

**Current assessment:** `[~]` Template and page-related frontend work is present in the project history. The full editing, persistence, responsive and recovery journey requires explicit verification.

**Exit criteria:**
- User can create/open a template and page.
- Supported edits are reflected in preview.
- Save/reopen preserves changes.
- Destructive actions are confirmed.
- Responsive behavior and keyboard access are tested.

### P5 — Design system and token workflow

**Objective:** deliver consistent tokens, groups, sets and themes.

Scope:
- Token-set management.
- Token CRUD and type validation.
- Token-group management.
- Theme management.
- Theme-token association and theme-specific values.
- Token propagation to consuming components.
- Token export formats and validation.

**Current assessment:** `[~]` Token-related Studio concepts and pages are part of the planned/current product structure. Mark each capability independently after confirming API integration, persistence, propagation and export output.

**Exit criteria:**
- Token values validate by type.
- Theme values resolve predictably.
- Token changes propagate to consumers.
- Exports are valid and reproducible.
- Permission and ownership checks pass.

### P6 — React code generation and export

**Objective:** generate an independently runnable React project from approved design data.

Scope:
- Versioned design representation/IR.
- React generator.
- TypeScript component and type output.
- Styling and asset generation.
- File tree and code viewer.
- Static/build validation.
- Downloadable project archive.
- Generation history, diff and restore.

**Current assessment:** `[ ]` Planned architecture; end-to-end design-to-code generation has not been evidenced in the current project status.

**Exit criteria:**
- Generated project builds independently.
- Output is modular and portable.
- No hidden dependency on Oola UI runtime unless explicitly documented.
- Validation and export are reproducible.
- User changes are protected during regeneration.

### P7 — Connectors and imports

**Objective:** add selected, secure external sources.

Order:
1. User-owned file/image uploads.
2. Figma.
3. GitHub import/export.
4. Public URL references.
5. OpenAPI.
6. Storybook only if demand justifies it.

**Current assessment:** `[F]` Connector roadmap; do not imply connector support until authorization, scopes, revocation and complete workflows exist.

**Exit criteria:**
- Connector access is explicit and revocable.
- Minimum scopes are used.
- Read/write behavior is clear.
- Imports are validated and audited.
- Rate limits and provider errors are handled.

### P8 — Vue and Angular output targets

**Objective:** add idiomatic framework-specific adapters after React is stable.

**Current assessment:** `[F]`

**Exit criteria:**
- Each adapter has its own acceptance suite.
- Generated project builds and tests independently.
- Unsupported features are reported clearly.
- Framework selector only enables accepted targets.

### P9 — Operations and hardening

**Objective:** make reliability, cost and recovery measurable.

Scope:
- Usage quotas and ledger.
- Generation job strategy compatible with hosting.
- Provider retry/fallback policy.
- Performance and asset lifecycle.
- Backup/restore exercise.
- Monitoring and incident response.
- Security and dependency reviews.
- Isolated preview infrastructure if justified.

**Current assessment:** `[~]` Basic hosting and deployment are established; operational monitoring, restore exercises, quotas and generation infrastructure remain to be verified or implemented.

### P10 — Backend code generation (future)

Potential Laravel API scaffolding, requests/resources/services/routes, migrations/models, OpenAPI, authorization patterns and tests. This phase requires a separate security architecture and human review. Never automatically run generated migrations or deploy generated backend code to production.

**Current assessment:** `[F]`

## 5. Dependencies

| Capability | Depends on | Enables |
|---|---|---|
| Identity | Laravel, database, token policy | Protected Studio |
| Studio entity APIs | Identity, schema and authorization | Template/page/token workflows |
| Page composition | Template/page model and editor state | Visual design |
| Token/theme workflow | Token model and validation | Consistent design system |
| Design IR | Stable page/component/token model | Code generation |
| React adapter | Stable IR and component contracts | React export |
| Connectors | Identity, credential storage and audit | External import/export |
| Vue/Angular adapters | Stable IR and React lessons | Additional targets |
| Backend generation | Separate security design | Full-stack scaffolding |

## 6. Release gates

Before a public release:
- Scope is approved and documented.
- Identity and Studio workflows pass end-to-end tests.
- Server-side ownership and authorization are enforced.
- Data persistence and recovery are verified.
- Generated files (if enabled) pass validation.
- Security review is complete.
- Hosting, backups and rollback are understood.
- Production smoke tests pass.
- Product checklist and release notes are updated.

## 7. Risk register

| Risk | Impact | Mitigation |
|---|---|---|
| Shared-hosting limits | Timeouts or unavailable workers | Verify limits; keep requests bounded |
| CORS/TLS misconfiguration | Browser cannot reach API | Test exact production origin and certificate chain |
| Environment mix-up | Local app calls production or vice versa | Vite mode-specific env files and build verification |
| Incomplete authorization | Cross-user data exposure | Server-side policy tests for every resource |
| Inconsistent design data | Broken rendering/export | Versioned schema and validation |
| Framework expansion too early | Maintenance and weak output | React first; adapter gates |
| Generated-code execution | Server compromise | No execution on production host |
| Provider costs | Unpredictable operating expense | Quotas and usage accounting |
| User edits overwritten | Loss of work | Versioning, diffs and restore |
| Deployment drift | Local/production behavior differs | Repeatable deploy and smoke-test checklist |

## 8. Working cadence and evidence

For every feature:
1. Confirm requirement and owning module.
2. Define API contract and data ownership.
3. Implement backend validation/authorization.
4. Implement frontend states and service integration.
5. Add automated tests.
6. Run lint, type-check, tests and build.
7. Deploy to staging/production as appropriate.
8. Run smoke tests and record evidence.
9. Update `product-checklist.md` and relevant design/architecture sections.

Evidence should include test command, result, date, environment and commit/deployment reference. Avoid recording secrets, personal data or live tokens.
---

## 9. Expanded delivery workstreams and dependency detail

### P1 extension — Account profile and security experience

Deliver the complete authenticated account menu and profile workflows:
- My Profile: retrieve and update permitted profile fields.
- Change Password: current-password/re-authentication policy, validation, success/failure feedback and token policy.
- Change Profile Photo: safe upload, preview, replacement, fallback avatar and removal if supported.
- Sign Out: API token revocation and complete client-state cleanup.

Exit criteria:
- Menu items are visible only where applicable and every enabled action works.
- API authorization prevents changing privileged fields.
- Upload validation is enforced server-side.
- Profile updates survive reload.
- Tests cover success, validation, unauthorized access and failed upload.

### P3 extension — Project and shell ownership

Complete project workspace and shell data ownership:
- Project CRUD and owner scoping.
- Project edit mode preserves existing workspace and pages.
- Project-level shell configuration is persisted separately from the selected shell definition.
- Platform built-in shell definitions are protected from normal user modification.
- Platform administration endpoints require explicit platform permissions.

Exit criteria:
- Cross-user project access tests fail safely.
- Project shell changes survive reload.
- Editing a project does not reset its existing shell unexpectedly.
- Built-in definitions cannot be modified by project users.

### P4 extension — End-to-end visual workspace

Treat the Page Designer as a cohesive IDE rather than a collection of controls.

Work packages:
1. Global editor shell and consistent menu row.
2. Complete editing toolbar with clear command grouping and disabled states.
3. Right-aligned Designer/Code/Preview mode selector with icon and short label.
4. Page context row and viewport controls.
5. Searchable, categorized component toolbox.
6. Canvas rendering and selection model.
7. Project Explorer and Properties inspector synchronization.
8. Page document schema and save/reopen.
9. Code view contract and preview renderer.
10. Undo/redo and revision recovery when implemented.

Exit criteria:
- Toolbar actions are present and have tested behavior.
- Mode switching preserves page context.
- Toolbox insertion creates valid document nodes.
- Canvas selection and inspector selection stay synchronized.
- Save/reopen produces the same document structure.
- Theme and responsive regression matrix passes.

### P4 extension — Template and Application Shell experiences

Keep the three related experiences separate:
- Template Customization: project-level shell composition.
- Application Shell Library: platform-admin shell catalogue and definition management.
- Page Designer Application Shell menu: access to the applicable shell action/library without duplicating the main navigation.

Exit criteria:
- User role determines access to the platform library.
- Project customization never mutates built-in definitions.
- Preview and saved shell configuration match.
- Region constraints and responsive behavior are validated.

### P5 extension — Platform appearance and project design themes

Separate Studio appearance from design themes being authored:
- Platform Light/Dark/System appearance.
- Project token sets and design themes.
- Shell preview and canvas rendering of project tokens.
- Semantic CSS variables and theme-aware component states.

Exit criteria:
- All listed Studio screens pass the theme regression matrix.
- No fixed dark/light islands remain.
- Text, controls and focus indicators meet contrast targets.
- Project theme changes do not unintentionally restyle Studio chrome.

### P6 — Code view and frontend output

Before claiming code generation:
- Define the versioned page/component IR.
- Specify how component registry schemas map to generated output.
- Define code-view read-only/editable behavior.
- Generate React + TypeScript output and assets.
- Validate the output in a safe build environment.
- Show file tree, diagnostics, diff and export.
- Protect user edits during regeneration.

Exit criteria remain those in Section 4. A static code sample or placeholder view is not a generator.

---

## 10. Release verification matrix

Every release candidate should record the following separately:

| Verification area | Minimum evidence |
|---|---|
| Static quality | ESLint, TypeScript check and production build output |
| Automated tests | Backend and frontend test commands, totals and failures |
| Identity | Login, current user, profile, password, photo and logout scenarios as enabled |
| Project workspace | Create, list, edit, reopen and ownership checks |
| Template/shell | Select, customize, save, reload and permission checks |
| Page Designer | Insert, select, edit, switch modes, save/reopen and failure recovery |
| Appearance | Light, Dark and System regression across all workspace screens |
| Responsive | Desktop baseline plus tablet/mobile behavior |
| Accessibility | Keyboard navigation, focus, labels and contrast |
| Production | Deployed smoke tests, API origin, CORS and TLS |

Do not use one successful page screenshot as evidence for the entire matrix.

## 11. Recommended implementation order

1. Audit current source against the product checklist and identify implemented API contracts.
2. Fix platform theme consistency using semantic tokens, then verify every screen in the matrix.
3. Complete profile menu actions and backend workflows.
4. Complete project shell ownership and platform-admin boundaries.
5. Stabilize Page Designer toolbar, modes, toolbox, canvas and inspector.
6. Implement and verify page persistence and save recovery.
7. Complete Code/Preview contracts and only then advance full code generation.
8. Expand AI/import/connectors after the core design document and save lifecycle are stable.
