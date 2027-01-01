# Oola UI — Product Scope, Feature and Release Checklist

**Document ID:** OUI-CHK-001  
**Version:** 1.2  
**Owner:** Oola Systems  
**Baseline:** 1 January 2027  
**Status:** Living product source of truth; statuses below reflect evidence available as of this update

## 1. Purpose and definition of done

This checklist is the product-level source of truth for Oola UI feature scope and delivery status. The first release prioritizes Identity, Studio foundations, visual design workflows and React frontend output. Backend code generation and additional framework targets are future scope.

A feature is complete only when:
- Its user journey and acceptance criteria are documented.
- UI loading, empty, success, validation and failure states are handled.
- Server-side validation and authorization exist where applicable.
- Data persists and can be retrieved correctly.
- Automated tests cover success, boundary and failure cases.
- Responsive and accessibility behavior is verified.
- Local verification is recorded.
- Production verification is separately recorded when the feature is deployed.

A visible page, route, database table or successful isolated API call is not sufficient evidence for end-to-end completion.

## 2. Status legend

| Marker | Meaning |
|---|---|
| `[x]` | Complete and verified against acceptance criteria |
| `[~]` | Partially implemented or implementation exists but verification is incomplete |
| `[ ]` | Not implemented / not yet verified |
| `[F]` | Future scope, deliberately excluded from current release |
| `[B]` | Blocked; record the blocking dependency |

**Status discipline:** This update uses `[~]` where project history confirms implementation or deployment work but does not establish complete end-to-end acceptance. It does not claim that all tests or production workflows pass. Replace `[~]` with `[x]` only after attaching the evidence described in the acceptance criteria.

## 3. Current project baseline

### 3.1 Confirmed from project work

- Laravel API and React + TypeScript + Vite frontend are in use.
- Identity and Studio are the two primary business modules.
- Local API and frontend development are configured.
- Production API and frontend have been deployed to MilesWeb.
- Browser login and Postman login have been made to work in local and deployed configurations.
- API authentication uses Sanctum Bearer tokens.
- CORS has been configured for the production frontend and local Vite origin.
- Vite environment separation has been established using `.env.local` and `.env.production`.
- Frontend folder architecture has been restructured around `modules/` and `shared/`.
- `src/shared/types` is the canonical shared types location; duplicate root/module-wide types folders should not be reintroduced.
- Service filenames follow the `<entity>-service.ts` convention.
- TypeScript/lint/build issues have been addressed iteratively; the current clean-checkout result still needs to be recorded after the latest changes.

### 3.2 Not yet established by available evidence

- Full registration, recovery, verification and logout journeys pass end to end.
- Every Studio entity has complete CRUD, authorization and persistence.
- Template/page edits persist and reopen correctly.
- Token/theme propagation and export are complete.
- A versioned design IR and end-to-end React generator are implemented.
- Generated projects build independently.
- Connectors, Vue/Angular generation and backend generation are available.
- Backup restoration, monitoring, quotas and operational recovery have been exercised.

## PART A — Platform and deployment foundation

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Public landing page | Product overview, navigation and sign-in entry work on supported viewports | `[~]` |
| 2 | React/TypeScript/Vite foundation | Clean install, type-check and production build succeed | `[~]` |
| 3 | Laravel API foundation | API boots, routes resolve and JSON errors are returned consistently | `[~]` |
| 4 | Local environment configuration | Vite local mode uses `http://localhost:8000` without editing production config | `[x]` |
| 5 | Production environment configuration | Production build uses `https://oolaui-api.oolasystems.com` | `[~]` |
| 6 | Frontend deployment | Production frontend is served from `oolaui.oolasystems.com` | `[~]` |
| 7 | API deployment | Laravel API is served from `oolaui-api.oolasystems.com` | `[~]` |
| 8 | TLS certificates | Valid certificate chain and HTTPS on both domains | `[~]` |
| 9 | CORS | Exact local and production frontend origins are allowed; Bearer-token mode does not require credentials | `[~]` |
| 10 | API routing/rewrite | Laravel API routes resolve through MilesWeb document root and rewrite rules | `[~]` |
| 11 | Error handling | Network, validation, authentication and server errors display actionable UI feedback | `[~]` |
| 12 | Deployment rollback | Documented rollback and recovery procedure tested | `[ ]` |

## PART B — Identity module

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Login UI | User can submit email/password and see clear validation/authentication feedback | `[~]` |
| 2 | Login API | Valid credentials return user and Sanctum Bearer token | `[x]` |
| 3 | Invalid credentials | Invalid credentials return safe error without exposing account details | `[~]` |
| 4 | Token handling | Token is stored/cleared according to the approved security policy | `[~]` |
| 5 | Authenticated API requests | Frontend sends Bearer token to protected API endpoints | `[~]` |
| 6 | Current-user endpoint | Reload restores valid authenticated user state | `[~]` |
| 7 | Logout | Current token is revoked and frontend protected state is cleared | `[~]` |
| 8 | Protected routes | Unauthenticated users are redirected; authenticated users can access permitted routes | `[~]` |
| 9 | Registration | Account can be created with validation and safe duplicate handling | `[ ]` |
| 10 | Email verification | Verification link/token lifecycle is secure and tested, if enabled | `[ ]` |
| 11 | Password recovery | Reset request and reset flow are secure and tested | `[ ]` |
| 12 | Password change | Authenticated user can change password with appropriate confirmation | `[ ]` |
| 13 | Rate limiting | Login and recovery endpoints are throttled and tests verify limits | `[~]` |
| 14 | Identity authorization | User profile and account operations enforce ownership | `[~]` |
| 15 | Identity automated tests | Feature tests cover success, invalid input, invalid credentials, token and logout | `[~]` |

**Evidence note:** Login has been demonstrated through Postman and browser use in local and deployed configurations. This does not by itself prove all Identity rows complete.

## PART C — Studio module: templates and pages

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Studio navigation/shell | Authenticated Studio shell and navigation render without router-context errors | `[~]` |
| 2 | Template catalogue | User can browse/search templates and open a template detail/preview | `[~]` |
| 3 | Template creation | User can create a template with validated metadata | `[~]` |
| 4 | Template editing | User can edit and persist template metadata/layout | `[~]` |
| 5 | Template duplication | Duplicated template receives a distinct identity and correct ownership | `[ ]` |
| 6 | Template deletion | Authorized deletion is confirmed and handled safely | `[ ]` |
| 7 | Template composition | Default Header + Left Sidebar + Content + Footer layout is available | `[~]` |
| 8 | Layout alternatives | Supported alternative layouts can be selected and saved | `[ ]` |
| 9 | Page catalogue | User can list and open pages in the correct scope | `[~]` |
| 10 | Page creation | User can create a page associated with its parent/template/project | `[~]` |
| 11 | Page editing | Supported page properties can be edited and saved | `[~]` |
| 12 | Page rename | Renamed page persists and navigation updates | `[ ]` |
| 13 | Page duplication | Duplicate has distinct identity and valid relationships | `[ ]` |
| 14 | Page ordering | User can reorder pages and order persists | `[ ]` |
| 15 | Page deletion | Authorized deletion and dependent-data behavior are tested | `[ ]` |
| 16 | Page designer | Supported page blocks/elements can be selected and edited | `[~]` |
| 17 | Save/reopen | Saved page is restored accurately after navigation/reload | `[ ]` |
| 18 | Ownership/authorization | Users cannot read or modify another user's protected Studio records | `[~]` |
| 19 | Studio automated tests | API and UI tests cover CRUD, validation and authorization | `[~]` |

## PART D — Studio module: design tokens and themes

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | DesignTokenSet management | Create, view, update and delete sets with scope validation | `[~]` |
| 2 | DesignToken management | Typed token values can be created, edited and validated | `[~]` |
| 3 | DesignTokenGroup management | Tokens can be grouped and group membership persists | `[~]` |
| 4 | DesignTheme management | Themes can be created, edited, selected and deleted safely | `[~]` |
| 5 | DesignThemeToken mapping | Theme-to-token associations are maintained without invalid duplicates | `[ ]` |
| 6 | DesignThemeTokenValues | Theme-specific values validate against token type | `[ ]` |
| 7 | Token resolution | Components resolve values consistently for selected theme | `[ ]` |
| 8 | Token propagation | Token changes update all consumers that reference the token | `[ ]` |
| 9 | Token validation | Invalid type, value, name and duplicate-key cases are rejected | `[ ]` |
| 10 | DesignTokenExport | Export definitions and output are valid and reproducible | `[ ]` |
| 11 | Token import/export tests | Round-trip and failure cases are tested | `[ ]` |
| 12 | Theme preview | User can preview supported themes and see consistent results | `[ ]` |

## PART E — Visual editor and component library

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Design canvas | Selectable pages/frames with contextual controls | `[~]` |
| 2 | Layout composition | Supported containers, grid, stack and flex regions | `[~]` |
| 3 | Component palette | Search and insert reusable components | `[~]` |
| 4 | Properties inspector | Edit content, layout, appearance and supported behavior | `[~]` |
| 5 | Layer tree | Select, rename, reorder, duplicate and delete supported layers | `[ ]` |
| 6 | Undo/redo | Editing operations can be reversed and replayed reliably | `[ ]` |
| 7 | Save/autosave | Persist changes and recover interrupted sessions | `[ ]` |
| 8 | Responsive preview | Desktop, tablet and mobile/custom viewport controls | `[ ]` |
| 9 | Foundation components | Typography, icon, separator, surface and primitives documented | `[~]` |
| 10 | Layout components | Container, grid, flex, stack, card, panel and split pane documented | `[~]` |
| 11 | Navigation components | Sidebar, navbar, topbar, tabs, breadcrumbs and pagination documented | `[~]` |
| 12 | Controls/forms | Inputs, buttons, selection and form controls have tested states | `[~]` |
| 13 | Data display | Tables, lists, badges, avatars and statistics documented | `[~]` |
| 14 | Feedback/overlays | Alert, toast, dialog, drawer, popover, tooltip and skeleton tested | `[~]` |
| 15 | Accessibility | Keyboard, focus, labels, semantics and contrast reviewed | `[ ]` |
| 16 | Component documentation | Props, variants, states, examples and accessibility notes available | `[ ]` |

## PART F — Design input and data sources

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Prompt brief | Capture product, audience, pages, visual direction and constraints | `[ ]` |
| 2 | Image/file upload | Safe upload, validation, storage and retrieval | `[ ]` |
| 3 | URL reference import | Inspect permitted public pages without access-control bypass | `[F]` |
| 4 | Figma connection | Authorized import of selected frames/variables/assets | `[F]` |
| 5 | GitHub import | Import user-authorized repositories | `[F]` |
| 6 | OpenAPI import | Parse user-supplied API specifications | `[F]` |
| 7 | Requirements summary | Review and correct interpreted requirements | `[F]` |
| 8 | Connector revocation | Revoke credentials and verify access is removed | `[F]` |

## PART G — Frontend code generation and export

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Versioned design representation | Pages, components, tokens and responsive rules are represented and validated | `[ ]` |
| 2 | React generation | Generate modular React components from approved design data | `[ ]` |
| 3 | TypeScript output | Generate typed props and reusable types | `[ ]` |
| 4 | Styling output | Generate maintainable styles and token references | `[ ]` |
| 5 | Component decomposition | Avoid monolithic page output | `[ ]` |
| 6 | Responsive output | Preserve supported responsive rules | `[ ]` |
| 7 | Accessibility output | Generate semantic markup and accessible labels | `[ ]` |
| 8 | Code preview | File tree and syntax-highlighted source | `[ ]` |
| 9 | Scoped regeneration | Regenerate selected scope without unrelated overwrite | `[ ]` |
| 10 | Export/download | Download a structured runnable project | `[ ]` |
| 11 | Build validation | Generated project passes safe static/build checks | `[ ]` |
| 12 | Generation history | Versions, restore and relevant prompt/model metadata | `[ ]` |
| 13 | Quality feedback | Missing imports/assets, type errors and warnings surfaced | `[ ]` |
| 14 | Independent build | Exported project builds without hidden Oola UI runtime dependency | `[ ]` |

## PART H — Preview and handoff

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Design preview | Restricted renderer previews saved design state | `[ ]` |
| 2 | Generated output preview | Preview runs in a safe isolated context | `[F]` |
| 3 | Viewport controls | Named and custom viewport widths | `[ ]` |
| 4 | Diagnostics | Relevant validation errors and warnings are surfaced | `[ ]` |
| 5 | GitHub export | Publish to authorized repository after confirmation | `[F]` |
| 6 | Handoff package | Setup instructions, dependencies and file tree included | `[ ]` |
| 7 | Reproducible export | Same saved generation version yields reproducible files | `[ ]` |

## PART I — Future framework and backend targets

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Vue adapter | Idiomatic Vue project builds and passes acceptance tests | `[F]` |
| 2 | Angular adapter | Idiomatic Angular project builds and passes acceptance tests | `[F]` |
| 3 | Framework selector | Only accepted targets are selectable | `[F]` |
| 4 | Backend generation specification | Separate supported-framework and security boundaries | `[F]` |
| 5 | Laravel API scaffolding | Routes, controllers, requests, resources, services and tests | `[F]` |
| 6 | Database generation | Reviewed migrations, models and relationships | `[F]` |
| 7 | Auth/authorization scaffolding | Secure defaults and explicit permission patterns | `[F]` |
| 8 | Backend test generation | Tests run in an isolated environment | `[F]` |
| 9 | Deployment artifacts | Safe environment examples and deployment guidance | `[F]` |

## PART J — Administration, security and operations

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | User administration | Authorized admin can manage accounts safely | `[ ]` |
| 2 | Usage ledger | Record usage by user, operation and provider | `[ ]` |
| 3 | Quotas | Enforce configured usage and rate limits | `[ ]` |
| 4 | Provider configuration | Server-side settings and secret management | `[F]` |
| 5 | Error monitoring | Production failures are observable without leaking secrets | `[ ]` |
| 6 | Audit history | Material identity, Studio and export operations recorded | `[ ]` |
| 7 | Backup | Database and user assets backed up | `[ ]` |
| 8 | Restore test | Backup restoration is exercised and documented | `[ ]` |
| 9 | Incident procedure | Owner, escalation, rollback and recovery steps documented | `[ ]` |
| 10 | Dependency/security review | Dependencies and deployment configuration reviewed | `[ ]` |

## 4. Immediate priorities

Recommended next work, in dependency order:

1. **P1 Identity verification:** complete current-user restoration, logout/token revocation, registration and the enabled recovery/verification flows; add API and browser tests.
2. **P2 frontend baseline:** run lint, TypeScript build, tests and production build from a clean checkout; record exact results and commit.
3. **P3 Studio audit:** map each Template, Page and DesignToken* screen to its API endpoint, model/table, validation, authorization and test.
4. **P4 template/page persistence:** verify create-edit-save-reload flows and the default Header + Left Sidebar + Content + Footer composition.
5. **P5 tokens/themes:** verify token type validation, group/set relationships, theme mappings, theme-specific values and export.
6. **P8 operational baseline:** confirm TLS, CORS, backups, restore, logs and deployment rollback.

Do not begin broad AI/code-generation or connector work until the core Studio data model and save/reopen journeys are reliable.

## 5. Product release gate

- [ ] Identity journeys pass locally and in production.
- [ ] Studio template/page/token journeys pass end to end.
- [ ] Server-side ownership and authorization tests pass.
- [ ] Data persists and can be restored.
- [ ] UI loading, empty, success and error states are complete.
- [ ] Responsive and accessibility checks are recorded.
- [ ] Lint, type-check, automated tests and production build pass.
- [ ] Production smoke tests pass.
- [ ] TLS, CORS and environment configuration are verified.
- [ ] Backup and rollback procedures are documented and exercised.
- [ ] Product documentation reflects the released implementation.

## 6. Verification record

Update this table after each release. Do not enter a pass result without running the command in the stated environment.

| Date | Environment | Command / check | Result | Commit / deployment | Owner |
|---|---|---|---|---|---|
| 30 Dec 2026 | Local / production | Login via Postman and browser | Working, as reported | Record commit/deployment ID | Oola Systems |
| Pending | Local | `npm run lint` | Not recorded in this update | — | — |
| Pending | Local | `npm run test` | Not recorded in this update | — | — |
| Pending | Local | `npm run build` | Not recorded in this update | — | — |
| Pending | Production | Identity + Studio smoke tests | Not recorded in this update | — | — |
---

## PART K — Global application shell, navigation and account management

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Shared authenticated header | Consistent brand, navigation, spacing and height across Projects, Templates, Design Tokens, Shell Library and project setup | `[~]` |
| 2 | Theme-aware global header | Header surface, text, icons, borders and hover/focus states follow Light/Dark/System | `[~]` |
| 3 | Primary navigation | Only implemented and authorized destinations are shown | `[~]` |
| 4 | Platform-admin navigation | Application Shell Library is visible only to platform administrators and protected by backend permission | `[~]` |
| 5 | Account menu identity | Displays correct avatar/initials, display name, email and role/description | `[~]` |
| 6 | My Profile | Opens a profile page/dialog, loads current profile and saves permitted fields | `[ ]` |
| 7 | Change Password | Securely changes password with validation and clear feedback | `[ ]` |
| 8 | Change Profile Photo | Validates and uploads image, updates avatar and survives reload | `[ ]` |
| 9 | Profile photo fallback | Missing/broken image falls back to initials/default avatar without layout shift | `[~]` |
| 10 | Remove Profile Photo | If offered, removes stored image safely and restores fallback avatar | `[ ]` |
| 11 | Sign Out | Revokes current token where supported and clears all protected client state | `[~]` |
| 12 | Account menu accessibility | Keyboard, Escape, outside click, focus restoration and accessible names | `[ ]` |

## PART L — Project workspace and project lifecycle

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Projects landing | Lists only projects the current user may access | `[~]` |
| 2 | Project card metadata | Name, description, project type, status and relevant stack are displayed accurately | `[~]` |
| 3 | Create project | Creates a server-backed project with validated settings | `[~]` |
| 4 | Edit project details | Updates metadata without deleting workspace/pages | `[~]` |
| 5 | Open project | Opens the correct project and retains its identity across routes | `[~]` |
| 6 | Project workspace path | Uses server-generated safe workspace identifiers; no client-controlled path traversal | `[~]` |
| 7 | Project ownership | Every project operation is scoped and authorized server-side | `[~]` |
| 8 | Project deletion | Confirms destructive action and handles workspace/assets according to policy | `[ ]` |
| 9 | Project empty/loading/error states | Each state is clear and recoverable | `[~]` |
| 10 | Project persistence | Project settings survive refresh and a new authenticated session | `[~]` |

## PART M — Template selection and application-shell composition

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Template collections | User can browse available starting layouts and descriptions | `[~]` |
| 2 | Default shell | Header + Left Sidebar + Content + Footer is the default starting layout | `[~]` |
| 3 | Header region | Optional header can be enabled/disabled and previewed | `[~]` |
| 4 | Left sidebar region | Optional left sidebar can be enabled/disabled and previewed | `[~]` |
| 5 | Content region | Content is mandatory and cannot be removed from a valid shell | `[~]` |
| 6 | Right sidebar region | Optional right sidebar is supported only in valid layouts | `[~]` |
| 7 | Footer region | Optional footer can be enabled/disabled and previewed | `[~]` |
| 8 | Sidebar mode | Expanded/compact/collapsed modes preview and persist correctly | `[~]` |
| 9 | Container width | Fluid/constrained width options preview and persist correctly | `[~]` |
| 10 | Content padding | Supported padding options preview and persist correctly | `[~]` |
| 11 | Breadcrumb option | Visibility setting affects preview and saved project | `[~]` |
| 12 | Page-title option | Visibility setting affects preview and saved project | `[~]` |
| 13 | Live preview accuracy | Preview matches the saved region set and layout options | `[~]` |
| 14 | Preview responsiveness | Preview does not overlap, clip or become unreadable at supported widths | `[~]` |
| 15 | Project-level shell isolation | Customization does not mutate shared built-in shell definitions | `[ ]` |
| 16 | Save/reload shell settings | All shell settings reload accurately from the API | `[~]` |

## PART N — Application Shell Library (platform administration)

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Platform-only access | Route, UI and API are restricted to platform administrators | `[~]` |
| 2 | Shell catalogue | Lists built-in and authorized custom shell definitions | `[~]` |
| 3 | Shell search | Searches name, layout and supported metadata | `[~]` |
| 4 | Shell filters | Type, layout, device and ownership filters work | `[~]` |
| 5 | Grid/list view | Both views show equivalent shell information | `[~]` |
| 6 | Shell detail panel | Shows preview, description, layout structure and variants | `[~]` |
| 7 | Built-in/custom distinction | Origin and ownership are visible | `[~]` |
| 8 | Create custom shell | Creates a validated platform/custom definition through API | `[ ]` |
| 9 | Import shell | Validates package, schema and assets before import | `[ ]` |
| 10 | Edit/publish shell | Permissioned versioned management of shell definitions | `[ ]` |
| 11 | Built-in protection | Ordinary project users cannot modify built-in definitions | `[ ]` |
| 12 | Shell version policy | Existing projects have documented update/pinning behavior | `[ ]` |

## PART O — Page Designer IDE workspace

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Designer workspace shell | Menu, toolbar, page context, toolbox, canvas and inspector align without overlap | `[~]` |
| 2 | Main menu row | File/Edit/View/Insert/Arrange/Format/Tools/AI/Help actions are grouped consistently | `[~]` |
| 3 | Application Shell main menu | Shell access is a main menu option; no redundant dropdown or duplicate right-side item | `[~]` |
| 4 | Toolbar document actions | New/Open/Save are present and work where enabled | `[~]` |
| 5 | Toolbar edit actions | Undo/Redo/Cut/Copy/Paste/Delete work and reflect availability | `[~]` |
| 6 | Toolbar selection tools | Selection and supported canvas tools work | `[~]` |
| 7 | Toolbar arrangement tools | Align/distribute/lock controls work where enabled | `[~]` |
| 8 | Toolbar completeness | Icons do not disappear, wrap unexpectedly or overlap at supported desktop widths | `[~]` |
| 9 | Mode selector | Designer, Code and Preview are grouped at the right of the editing toolbar | `[~]` |
| 10 | Mode labels | Each mode displays a short readable label beside its icon | `[~]` |
| 11 | Mode switching | Switching modes retains project and page context | `[~]` |
| 12 | Page context row | Page name and project identity are correct and editable as supported | `[~]` |
| 13 | Viewport presets | Desktop/tablet/mobile selections update canvas viewport | `[~]` |
| 14 | Zoom controls | Zoom in/out and displayed percentage remain synchronized | `[~]` |
| 15 | Grid toggle | Grid visibility follows the toolbar state | `[~]` |
| 16 | Toolbox search | Search filters available component controls accurately | `[~]` |
| 17 | Toolbox categories | Layout/Basic/Inputs/Navigation/Data/Media/Feedback/Advanced/Custom show correct items | `[~]` |
| 18 | Toolbox insertion | Click/drag adds a valid component node to the page model | `[~]` |
| 19 | Canvas empty state | Explains how to add the first component and provides a usable action | `[~]` |
| 20 | Canvas selection | Selected element has clear visual feedback and stable identity | `[~]` |
| 21 | Project Explorer | Shows page/layer structure and supports documented operations | `[~]` |
| 22 | Properties inspector | Displays relevant properties for selected component | `[~]` |
| 23 | Selection synchronization | Canvas and Project Explorer selection remain synchronized | `[ ]` |
| 24 | Inspector editing | Supported property edits update the page model and canvas | `[~]` |
| 25 | Undo/redo history | Reverses/reapplies supported editing operations correctly | `[ ]` |
| 26 | Save state | Distinguishes saved, saving, unsaved, failed and conflict states | `[~]` |
| 27 | Page persistence | Saved document reloads with equivalent structure and properties | `[ ]` |
| 28 | Responsive panel behavior | Toolbox/inspector collapse or become drawers on narrow screens | `[ ]` |

## PART P — Code and Preview modes

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Code view identity | Displays the correct page/file name and project context | `[~]` |
| 2 | Code editability disclosure | Clearly states read-only or editable behavior | `[~]` |
| 3 | Syntax presentation | Code has readable typography, syntax contrast and scrolling | `[~]` |
| 4 | Back to Designer | Returns to the same page and selection/context where possible | `[~]` |
| 5 | Code reflects design | Code output is derived from the current validated page model | `[ ]` |
| 6 | Preview reflects design | Preview shows the same page/shell state as the designer | `[~]` |
| 7 | Preview viewport | Desktop/tablet/mobile options are reflected accurately | `[~]` |
| 8 | Preview isolation | No arbitrary generated code runs in authenticated Studio origin | `[ ]` |
| 9 | Unsaved preview status | User can tell whether preview includes unsaved edits | `[ ]` |
| 10 | Diagnostics | Validation errors/warnings are shown with useful context | `[ ]` |

## PART Q — Platform appearance and theme consistency

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Light appearance | All Studio chrome and pages use consistent light surfaces and readable text | `[~]` |
| 2 | Dark appearance | All Studio chrome and pages use consistent dark surfaces and readable text | `[~]` |
| 3 | System appearance | Follows operating-system preference and updates appropriately | `[~]` |
| 4 | Semantic theme tokens | Shared components consume semantic background/text/border/accent tokens | `[~]` |
| 5 | No fixed-theme islands | No page, toolbar, sidebar or code view remains unintentionally fixed to one theme | `[~]` |
| 6 | Project/platform theme separation | Project preview uses project design tokens, not accidental Studio chrome values | `[ ]` |
| 7 | Text contrast | Primary, secondary, muted, placeholder and disabled text remain legible | `[~]` |
| 8 | Control contrast | Inputs, selects, checkboxes, buttons and selected states are distinguishable | `[~]` |
| 9 | Focus visibility | Keyboard focus is visible in all themes | `[ ]` |
| 10 | Theme regression suite | All screens in the design specification are checked in Light/Dark/System | `[ ]` |

## PART R — Accessibility, usability and visual regression

| # | Capability | Acceptance criteria | Status |
|---:|---|---|---|
| 1 | Keyboard navigation | All menus, toolbar actions, toolbox items and dialogs are keyboard reachable | `[ ]` |
| 2 | Accessible icon buttons | Icon-only controls have accessible names and tooltips | `[~]` |
| 3 | Focus management | Dialog/menu open and close behavior preserves logical focus | `[ ]` |
| 4 | Contrast | Text and interactive controls meet WCAG 2.2 AA target | `[ ]` |
| 5 | Responsive navigation | Header and primary navigation remain usable at supported widths | `[~]` |
| 6 | No unintended overflow | Pages avoid clipped controls and horizontal overflow | `[~]` |
| 7 | Visual regression | Shared header, wizard, preview, toolbox, canvas and Code view have baseline screenshots | `[ ]` |
| 8 | Cross-page consistency | Shared controls use the same spacing, typography, shape and state rules | `[~]` |

## PART S — Required end-to-end acceptance journeys

- [ ] **New project:** sign in → Projects → Create New Project → project settings → select template → customize shell → review/save → open project.
- [ ] **Edit project:** open existing project → edit settings → preserve existing workspace/pages → save → reload and verify.
- [ ] **Customize shell:** select collection → change regions/options → inspect live preview → save → navigate away → reopen and verify.
- [ ] **Platform shell administration:** platform admin → Application Shell Library → search/filter/select shell → inspect details; verify non-admin is denied.
- [ ] **Page composition:** open project → Page Designer → search toolbox → insert component → select in canvas/tree → edit properties → save → reload.
- [ ] **Designer modes:** switch Designer → Code → Preview → Designer and verify page identity and state remain consistent.
- [ ] **Profile management:** account menu → My Profile → save profile → Change Password → Change Profile Photo → verify avatar → Sign Out.
- [ ] **Theme consistency:** change Light/Dark/System and verify global header, wizard, template preview, shell library, toolbox, canvas, inspector and Code view.
- [ ] **Failure recovery:** simulate API/network/save failure and verify user input is retained with a clear retry path.

## PART T — Evidence register and maintenance rules

For each completed row, record:
- Verification date and environment.
- Exact command or manual scenario.
- Test count/result where applicable.
- Commit SHA or deployment identifier.
- Relevant screenshot/video or test report reference.
- Known limitation and owner.

A status of `[~]` means the UI or implementation has been observed but full acceptance evidence is incomplete. Do not promote a row to `[x]` solely because it appears in a screenshot.

When a route, menu item, screen, data contract or permission changes:
1. Update this checklist.
2. Update the corresponding screen flow in `design.md`.
3. Update ownership/API/security boundaries in `architecture.md`.
4. Update phase dependencies and exit criteria in `plan.md`.
5. Add a regression test or manual verification scenario.
