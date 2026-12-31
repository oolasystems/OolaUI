# Oola UI — Product and Delivery Plan

**Document ID:** OUI-PLAN-001  
**Version:** 1.1  
**Owner:** Oola Systems  
**Status:** Working delivery roadmap; completed items require evidence  
**Last updated:** 30 December 2026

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
