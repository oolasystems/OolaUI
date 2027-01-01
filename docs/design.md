# Oola UI — Product and Experience Design Specification

**Document ID:** OUI-DES-001  
**Version:** 1.2  
**Owner:** Oola Systems  
**Scope:** Web platform, Identity experience, Studio workspace and frontend code generation  
**Last updated:** 1 January 2027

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
---

## 17. Detailed screen inventory and interaction specification

This section records the expanded Studio experience and the current design direction. It is a design reference, not proof that every listed interaction is already implemented.

### 17.1 Global authenticated application shell

The global shell is shared by Projects, Templates, Design Tokens, Application Shell Library and project setup pages.

**Top navigation responsibilities**
- Oola UI brand and Studio identity.
- Primary navigation to user workspace destinations.
- Platform administration destination only for authorized platform administrators.
- Notifications/help/theme controls where enabled.
- Authenticated account menu at the far right.

**Visual rules**
- Keep a stable header height and alignment across pages.
- Use the selected platform appearance consistently.
- Avoid a fixed dark header when Light mode is selected or a fixed light header in Dark mode.
- Maintain readable text/icon contrast and visible keyboard focus.
- Do not allow page-specific CSS to unintentionally override the global header.

### 17.2 Account context menu

The account menu should contain:
- User avatar or initials.
- Display name.
- Email address.
- Role/description.
- My Profile.
- Change Password.
- Change Profile Photo.
- Sign Out.

If the user has no profile photo, show initials or a default avatar. If a photo exists, show it with a deterministic fallback when the image fails. Profile photo upload should show progress, validation and success/failure feedback. Password change should never expose the current or new password in logs or UI text. Sign Out should clear authenticated client state and revoke the active token when the API supports it.

### 17.3 Projects landing page

Purpose: list, create and reopen the user's projects.

Expected content:
- Workspace heading and short description.
- Create New Project action.
- Project cards/list with name, project type, status and short description.
- Framework/technology tags where meaningful.
- Edit Details and Open Project actions.
- Loading, empty, error and pagination states.

Expected flow:
1. Open Projects.
2. Create a new project or select an existing project.
3. Edit project details without losing its workspace/pages.
4. Open project to continue template/page design.
5. Return to Projects and verify the saved project remains present.

Project cards must not expose another user's project. Long descriptions should be clamped or expandable so cards remain scannable. Duplicate projects should be visually distinguishable by their own names and identifiers.

### 17.4 Project creation/edit wizard

The wizard is a guided project setup flow. Editing an existing project must preserve its workspace and saved pages unless the user explicitly changes or deletes them.

**Step 1 — Project settings**
- Project name and description.
- Project type (for example Web, Mobile or Windows, subject to supported targets).
- Language and framework.
- Technology stack selections.
- Validation and clear required-field indicators.

**Step 2 — Visual template**
- Browse/select a starting shell/template.
- Show a concise description and layout preview.
- Distinguish supported choices from future/unsupported choices.
- Default selection follows the standard Header + Left Sidebar + Content + Footer composition unless the user chooses another supported layout.

**Step 3 — Template customization**
- Live application preview.
- Shell Components: Header, Left Sidebar, Content, Right Sidebar and Footer.
- Content remains mandatory.
- Sidebar mode, container width and content padding.
- Breadcrumb and page-title visibility.
- Changes must be reflected in the preview without clipping or overlapping the controls.
- The preview must show the same region combination that will be saved.

**Step 4 — Review and save**
- Summarize project settings, selected template and shell configuration.
- Allow navigation back to correct a setting.
- Save through the API and show the actual result.
- On failure, preserve the entered values and allow retry.

**Edit mode**
- Clearly identify the project being edited.
- Load its persisted configuration before presenting editable defaults.
- Do not silently reset an existing shell to the default.
- Cancel returns to the prior project context without applying unsaved changes.

### 17.5 Template Customization page

This is the project-level shell composition experience. It is distinct from the platform Application Shell Library.

**Layout**
- Template Collections panel.
- Live application preview.
- Customize Application Shell panel.

**Template Collections**
- Show available starting collections with name, description and visual structure.
- Selecting a collection updates the preview and settings.
- Indicate the selected collection clearly.
- Distinguish system-provided templates from project-owned/custom choices.

**Live preview**
- Render header, navigation/sidebar, content and footer regions according to the selected configuration.
- Keep content text and controls readable in both Light and Dark appearance.
- Prevent sidebar and content overlap.
- Use responsive scaling or an internal scroll area; do not compress content until it becomes unreadable.
- Preview must reflect the selected options, not a hard-coded sample layout.

**Customization panel**
- Enable/disable optional shell regions.
- Content is mandatory and should appear checked/disabled if it cannot be removed.
- Select sidebar mode, container width and content padding.
- Toggle breadcrumbs and page-title area.
- Save and reopen to confirm project-specific persistence.

### 17.6 Application Shell Library — platform administration

This is a platform-level catalogue and should be shown only to authorized platform administrators. It is not a duplicate project setting page.

Expected catalogue experience:
- Shell Library, My Shells, Custom Shells, Favorites and Recently Used filters/views where supported.
- Search by name/layout/keyword.
- Filter by type, layout and device support.
- Built-in and Custom distinctions.
- Grid/list display.
- Shell cards with thumbnail, name, layout tags and responsive status.
- Detail panel with preview, description, layout structure and variants.
- Create Custom Shell and Import Shell actions only when their backend workflows exist.
- Publish/version controls only when implemented.

Built-in shell definitions must be protected from ordinary-user edits. A project may select and customize a project-level instance without modifying the platform source definition.

### 17.7 Page Designer — IDE workspace

The Page Designer is the central visual composition environment. Its layout should remain predictable across Designer, Code and Preview modes.

**A. Main menu row**
- File, Edit, View, Insert, Arrange, Format, Tools, AI and Help as implemented.
- Application Shell is a main menu option for shell-related functionality; do not add a redundant dropdown or duplicate shell option in a separate right-side menu.
- Menus must be keyboard accessible and should not contain actions that are not implemented.

**B. Editing toolbar**
- Document actions: New, Open and Save where supported.
- Edit actions: Undo, Redo, Cut, Copy, Paste and Delete where supported.
- Selection and canvas tools.
- Alignment/distribution/arrangement controls where supported.
- Lock/unlock where supported.
- Viewport/device and zoom controls.
- Preview and Generate Code actions only when their workflows are available.
- Keep icon spacing, separators and disabled states consistent. Toolbar items must not disappear behind the mode selector at common desktop widths.

**C. Mode selector**
- Designer, Code and Preview.
- Use an icon plus short text label for each mode.
- Keep the group aligned to the extreme right of the editing toolbar.
- Show one selected mode at a time with clear active/focus states.
- Switching modes should preserve the current project and page context.

**D. Page context row**
- Page label and editable page name.
- Project name/context.
- Desktop/tablet/mobile viewport presets.
- Zoom controls and grid toggle.
- Clearly identify the selected viewport and zoom percentage.

**E. Toolbox**
- Search controls.
- Categories such as Layout, Basic, Inputs, Navigation, Data, Media, Feedback, Advanced and Custom, subject to the component registry.
- Compact icon-and-label tiles.
- Click or drag to add only supported controls.
- Search results must be keyboard reachable.
- Empty search state and category empty state must be understandable.

**F. Canvas**
- Display the page and enabled application-shell regions.
- Distinguish shell structure from editable page content.
- Select a component and synchronize selection with Project Explorer and Properties.
- Show empty state with a clear add-component action.
- Provide visible selection and drop feedback.
- Avoid faint text, low-contrast outlines and colours that blend into the canvas.

**G. Workspace inspector**
- Project Explorer tab for page/layer/component structure.
- Properties tab for the selected node.
- No-selection state should explain how to select a control.
- Property groups should be understandable and should not show irrelevant fields for the selected component.

### 17.8 Code view

Code view should:
- Identify the page/file being represented.
- State whether code is read-only or editable.
- Show syntax highlighting and readable line spacing.
- Use a contrasting editor surface and text palette in both appearance modes.
- Preserve the current project/page context.
- Provide a clear Back to Designer action.
- Display generation/validation warnings where available.

If code is generated from the design model, keep the relationship explicit. Do not imply that arbitrary edits in a read-only code preview are saved back into the visual model.

### 17.9 Preview mode

Preview should:
- Show the current page composition with project shell configuration.
- Provide desktop/tablet/mobile or custom viewport options when supported.
- Hide editor-only selection borders and toolbox UI.
- Reflect current unsaved changes only if the preview explicitly indicates that it is previewing unsaved state.
- Keep preview isolated from arbitrary code execution.
- Show a useful empty state when no components have been added.

---

## 18. Theme, colour and visual quality rules

### 18.1 Separate platform theme from project theme

The platform Light/Dark/System setting controls the Oola UI Studio interface. Project design tokens control the application being created. The project preview must not accidentally inherit the Studio's dark or light colours unless the project theme explicitly references them.

### 18.2 Semantic contrast roles

Every surface must pair with a text role:
- Main background → primary text.
- Raised panel/card → primary text.
- Muted surface → secondary text.
- Input surface → readable input text and placeholder.
- Selected/active control → selected text with sufficient contrast.
- Disabled control → visibly disabled but still legible.
- Canvas selection outline → visible against the canvas and component.
- Code editor background → syntax palette designed for that background.

Avoid using opacity alone to communicate hierarchy where it makes text unreadable. Do not set an entire page to a tinted accent colour. Accent colour should be reserved for primary actions, selected states, focus and small highlights.

### 18.3 Theme regression matrix

Verify each of these surfaces in Light, Dark and System modes:
- Global header and navigation.
- Projects list/cards.
- Project wizard steps and form controls.
- Template collection cards and live preview.
- Application Shell Library catalogue/detail panel.
- Page Designer main menu and toolbar.
- Toolbox categories, search and component tiles.
- Canvas, shell regions and selection outlines.
- Project Explorer and Properties inspector.
- Code view.
- Account menu and dialogs.

A page passes only when background, text, border, icon, input, selected, hover, focus and disabled states are all legible.

### 18.4 Responsive and accessibility rules

- Desktop is the primary visual editing target.
- At smaller widths, collapse or drawer the toolbox and inspector rather than shrinking all three columns indefinitely.
- Avoid horizontal overflow in global navigation and wizard content.
- All icon-only buttons require accessible names and tooltips.
- Menus support keyboard navigation, Escape and sensible focus restoration.
- Use semantic headings and form labels.
- Keep focus indicators visible in both themes.
- Review contrast against WCAG 2.2 AA as the target.

---

## 19. UX acceptance scenarios

1. A user changes Studio appearance to Light; the global header, toolbox, shell preview and Code view all become consistently light without dark fixed panels.
2. A user changes Studio appearance to Dark; all text and controls remain readable and no light fixed panels remain unintentionally.
3. A user chooses System; the platform follows the operating-system preference and responds when that preference changes.
4. A user customizes a project's sidebar and content width; the live preview updates and the saved project retains those settings after reload.
5. A normal Studio user can select a built-in shell and customize their project instance but cannot alter the platform definition.
6. A platform administrator can reach the Application Shell Library through the main navigation.
7. A user opens the Page Designer and can identify the menu, toolbar, mode selector, toolbox, canvas and inspector without overlapping controls.
8. A user switches Designer → Code → Preview → Designer and retains the same page context.
9. A user opens the account menu and can reach My Profile, Change Password, Change Profile Photo and Sign Out.
10. A user can identify whether changes are saved, unsaved or failed to save.
