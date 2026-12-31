# Oola UI — Product and Experience Design Specification

**Document ID:** OUI-DES-001  
**Version:** 1.1  
**Owner:** Oola Systems  
**Scope:** Web platform, Identity experience, Studio workspace and frontend code generation  
**Last updated:** 30 December 2026

## 1. Product vision

Oola UI helps developers, designers, product owners and teams turn product ideas and visual references into editable interface designs and usable frontend code. It connects requirements, templates, pages, design tokens, themes, reusable components, preview and export.

The first release focuses on frontend design and React code generation. Backend code generation, additional framework targets and advanced integrations remain separately gated future capabilities.

### Experience objectives

1. Reduce the time from idea/reference to a usable frontend.
2. Make designs editable rather than one-shot generated images.
3. Keep tokens, themes and components consistent across pages.
4. Let users inspect and control generated source.
5. Make framework support explicit and truthful.
6. Preserve ownership and portability of exported code.
7. Explain validation and generation failures clearly.
8. Keep Identity and Studio experiences coherent but independently organized.

## 2. Personas

| Persona | Primary goal | Experience needs |
|---|---|---|
| Product owner/founder | Turn an idea into a prototype | Brief, page map, preview and export |
| UI/UX designer | Explore and refine layouts | Canvas, tokens, components and responsive preview |
| Frontend developer | Generate maintainable code | Typed output, file tree, code viewer and validation |
| Full-stack developer | Align UI with backend contracts | OpenAPI import, typed models and framework selection |
| Agency/consultant | Produce repeatable client deliverables | Templates, reusable design systems and export |
| Oola UI administrator | Operate the platform | User, usage, quota, provider and diagnostic controls |

## 3. Product modules and navigation

The product is organized into two primary application modules:

### 3.1 Identity

Identity includes:
- Login.
- Registration.
- Logout.
- Current-user/session state.
- Password recovery and reset, when available.
- Email verification, when available.
- Profile and account settings.
- Authentication feedback, validation and protected-route behavior.

Identity screens should be visually consistent with Oola UI but should not depend on Studio page components.

### 3.2 Studio

Studio includes:
- Templates and template composition.
- Pages and page designer.
- Design token sets.
- Design tokens and token groups.
- Design themes.
- Theme-token mapping and theme-specific values.
- Design-token export.
- Future canvas, reusable component catalogue, assets, responsive preview and code generation.

### 3.3 Public experience

Public landing and product-information pages are outside the authenticated Studio workflow. If retained in the frontend, keep them in a distinct public module rather than mixing them into Identity or Studio.

## 4. Core user journeys

### 4.1 Identity journey

1. User opens the public application or a protected Studio URL.
2. Unauthenticated user is directed to Login.
3. User submits email and password.
4. API validates credentials and issues a Bearer token.
5. Frontend stores and uses the token according to the approved token-storage policy.
6. Frontend loads the current user and enters the authorized application.
7. On logout, the token is revoked and protected state is cleared.
8. Invalid credentials, validation errors, expired/revoked tokens and network failures receive clear messages.

Registration, recovery and verification journeys should be enabled only when their backend endpoints and end-to-end tests are complete.

### 4.2 Studio journey

1. User enters Studio after authentication.
2. User selects or creates a template/design workspace.
3. User creates or opens a page.
4. User composes or edits page content and layout.
5. User applies design tokens and theme values.
6. User previews the result at supported viewport sizes.
7. User saves changes and can reopen the design.
8. User exports supported design-token data or generated frontend code when that capability is available.

The product must not imply persistence, live preview, AI generation or export support unless the relevant workflow is connected end to end.

## 5. Information architecture

Suggested authenticated navigation:

- Studio dashboard
- Templates
- Pages / Page Designer
- Design Tokens
  - Token Sets
  - Tokens
  - Token Groups
  - Themes
  - Theme Token Values
  - Export
- Components / Design System
- Assets
- Generation History
- Account / Settings
- Help / Documentation

Show only implemented and authorized destinations. Empty states should explain what the user can do next.

## 6. Workspace layout

The default Studio composition is **Header + Left Sidebar + Content + Footer**.

Desktop:
1. **Header:** Oola UI identity, workspace/page context, save state and primary actions.
2. **Left sidebar:** Studio navigation, page/template tree or contextual navigation.
3. **Content:** selected page, table, editor or design workspace.
4. **Footer:** contextual status, version/build information or workspace assistance where useful.

For an editor screen, the content region may contain:
- Left contextual panel: pages, layers, components or assets.
- Main canvas: selected page/frame.
- Right inspector: content, layout, style, responsive and accessibility properties.
- Collapsible lower panel: code, diagnostics and history, when implemented.

On narrow screens, panels should become drawers or stacked views. Do not compress the full desktop layout into a phone-sized viewport.

## 7. Design language

Use a clean developer-tool interface:
- Neutral backgrounds and clearly bordered panels.
- Restrained accent colors.
- Consistent typography and spacing.
- Rectangular controls with slight corner rounding.
- Visible focus states and meaningful hover states.
- Limited decorative gradients and shadows.
- Clear separation between editing, preview and code modes.

Preserve established Oola UI branding and existing visual decisions when refactoring architecture. A structural refactor must not silently redesign the product.

## 8. Template experience

Template catalogue and composition should support, as implemented:
- Browse/search templates.
- Template preview and description.
- Create from template.
- Edit template metadata.
- Compose layout regions.
- Save and reopen template definitions.
- Distinguish built-in/system templates from user-owned templates.
- Confirm destructive operations.

The default live layout in Template Composition is Header + Left Sidebar + Content + Footer. If other layouts are supported, show them as explicit alternatives and preserve the selected layout.

## 9. Page and visual editor behavior

### 9.1 Page management

Expected capabilities:
- Create, rename, duplicate, reorder and delete pages.
- Display page name and relevant metadata.
- Associate a page with the correct template/project/workspace.
- Confirm destructive deletion.
- Preserve changes across navigation and reload.

### 9.2 Canvas

When the full canvas is implemented:
- Support pages/frames and responsive presets.
- Show selection outlines and clear hover/focus affordances.
- Support zoom, pan and fit-to-screen.
- Keep selection and inspector synchronized.
- Prevent accidental loss of edits.
- Provide undo/redo and visible save state.
- Distinguish design preview from generated runtime.

### 9.3 Layers and components

- Hierarchical element tree.
- Select, rename, reorder, group, duplicate and delete where supported.
- Distinguish reusable component instances.
- Provide keyboard navigation and useful empty states.

### 9.4 Properties inspector

Group properties into:
- Content: text, labels, images, links and accessible names.
- Layout: display, alignment, size, spacing, grid/flex and positioning.
- Appearance: color, typography, border, radius, shadow and opacity.
- Responsive: breakpoint-specific overrides.
- Behavior: supported interactions and states.
- Accessibility: semantic role, labels and contrast hints.

Raw CSS may be an expert option, but must not be the only editing method.

## 10. Design token and theme experience

### 10.1 Token categories

- Colors: primary, secondary, accent, background, surface, text, border and status.
- Typography: family, size, weight, line-height and letter spacing.
- Spacing scale.
- Radius and elevation.
- Breakpoints and responsive rules.
- Motion duration and easing.

### 10.2 Domain concepts

- **DesignTokenSet:** collection and scope for tokens.
- **DesignTokenGroup:** logical grouping for navigation and organization.
- **DesignToken:** typed token with a stable name/key and value.
- **DesignTheme:** named theme or visual mode.
- **DesignThemeToken:** association between a theme and a token.
- **DesignThemeTokenValue:** value applied to a token in a particular theme.
- **DesignTokenExport:** selected export format/configuration and resulting artifact.

Token changes should propagate to components referencing those tokens. Local overrides must be explicit and understandable. Validate token type/value compatibility and prevent ambiguous duplicate keys within the relevant scope.

## 11. Component library experience

Catalogue categories:
- Foundation: typography, icon, separator and surface.
- Layout: container, grid, flex, stack, card, panel and split pane.
- Navigation: sidebar, topbar, tabs, breadcrumbs and pagination.
- Controls: button, input, select, checkbox, radio, switch and slider.
- Data display: table, list, badge, avatar, statistic and progress.
- Data entry: form field, date picker and file upload.
- Feedback: alert, toast, skeleton and empty state.
- Overlays: dialog, drawer, popover and tooltip.

Each documented component should include preview, variants, states, editable properties, accessibility notes and code sample. Do not mark the catalogue complete merely because a component is present in source code; verify its behavior and documentation.

## 12. Preview and responsive behavior

Provide named viewport presets and custom width when supported. Identify viewport size and unsupported behavior. Verify overflow, text wrapping, touch targets and navigation collapse. Preview must not imply full device/browser testing.

Generated code should not be executed in the authenticated application origin. Use a restricted renderer or isolated preview environment.

## 13. Code generation UX

- React is the initial supported output target.
- Vue and Angular remain disabled until their adapters pass acceptance.
- Show generated file tree, syntax-highlighted source, assumptions, warnings, validation results and export action.
- Output should be modular, readable, typed where appropriate and independently runnable.
- Regeneration should be scoped and show diffs before replacing user-modified files.
- Maintain generation version history and restore capability.

## 14. Data-source experience

For each connector show:
- Source name and connection state.
- Granted scopes.
- Selected files/resources.
- Last import/sync.
- Read/write permissions.
- Disconnect and revoke action.
- Clear error and rate-limit information.

Start with high-value sources only: user uploads, Figma, GitHub, public URL and OpenAPI. Storybook is later and demand-dependent.

## 15. Accessibility and responsive quality

Target WCAG 2.2 AA as a design goal, subject to evaluation:
- Semantic controls and accessible names.
- Keyboard navigation and visible focus.
- Associated form errors.
- Non-color status cues.
- Reduced-motion support.
- Adequate contrast and touch targets.
- Accessible dialogs, drawers, tables and code panels.

## 16. UX acceptance criteria

A first-time user should be able to:
1. Register or sign in through a reliable Identity journey.
2. Reach only authorized Studio areas.
3. Open or create a template/page.
4. Understand the selected page and available actions.
5. Edit supported design properties and tokens.
6. Save and reopen work without loss.
7. Preview supported responsive states.
8. Export supported output with clear limitations.

Each journey must be verified on local and production deployments before being described as production-ready.
