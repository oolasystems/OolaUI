# Oola UI Web — Unit, Component and Workflow Test Strategy

**Version:** 1.0 | **Framework:** Proposed Vitest, React Testing Library and user-event  
**Status:** Target strategy; no passing suite is implied

## 1. Purpose
Define tests for the React frontend, visual editor, design-system components, responsive preview, code viewer, framework selector and export workflow.

## 2. Test levels
- **Unit:** formatters, token resolution, layout calculations, IR transforms and framework selection.
- **Component:** props, variants, controlled state, keyboard behavior and accessible output.
- **Integration:** workspace with mocked API, router, storage and generation service.
- **Workflow regression:** project creation through edit, generation, preview and export.
- **Visual regression:** critical editor panels, component states and responsive layouts where practical.
- **Static gates:** TypeScript, ESLint, formatting and production build.

## 3. Priority inventory
| Priority | Area | Required checks |
|---|---|---|
| P0 | App shell/navigation | Routes, workspace navigation, loading/error and responsive behavior |
| P0 | Authentication/projects | Login states, project creation, ownership errors and persistence |
| P1 | Design canvas | Selection, layers, zoom, pan, add/remove/reorder and keyboard support |
| P1 | Properties inspector | Content/style/layout edits and synchronization with canvas |
| P1 | Design tokens | Token updates propagate to referencing components |
| P1 | Autosave/history | Save state, interrupted request, undo/redo and restore |
| P1 | React generation | File tree, source output, warnings and stable regeneration |
| P1 | Code export | Archive download, correct paths and handoff instructions |
| P2 | Responsive preview | Viewport changes, overflow and mobile layout |
| P2 | Connectors | Connection state, scopes, import selection and disconnect |
| P2 | Vue/Angular selectors | Targets remain unavailable until adapter acceptance |
| P3 | Administration | Usage, quotas, provider settings and diagnostics |

## 4. Critical assertions

### Editor
- Canvas and layer-tree selection remain synchronized.
- Property edits update the correct design node.
- Undo/redo restores state without losing unrelated changes.
- Autosave failures are visible and recoverable.
- Unsupported properties are not silently discarded.

### Generation
- React is the initial selectable target.
- Vue/Angular are not represented as production-ready before adapter acceptance.
- Generated files are readable and typed where configured.
- Regeneration does not silently overwrite user edits.
- Warnings identify unsupported or omitted behavior.
- Export does not depend on private Oola UI endpoints/runtime unless explicitly selected.

### Accessibility and responsive
- Interactive controls have accessible names.
- Keyboard navigation and focus order are predictable.
- Dialogs/drawers manage focus.
- Layouts avoid unintended horizontal overflow.
- Reduced-motion preferences are respected.

### Security-sensitive UI
- Connector tokens are never rendered.
- Unauthorized project/asset requests show safe errors.
- Generated preview does not inherit authenticated cookies or privileged state.
- UI does not claim generated code is secure/production-ready merely because it builds.

## 5. Conventions
Query by role, label and accessible name before test IDs. Use user-event. Mock API/provider boundaries rather than internal implementation. Use synthetic fixtures. Test loading, empty, error, disabled and success states. Avoid brittle snapshot-only coverage for editor behavior.

## 6. Execution commands
Use actual package scripts and lockfile. Typical proposed commands:

```bash
npm ci
npm test
npx vitest run --coverage
npx tsc --noEmit
npm run lint
npm run build
```

Exact commands may change with selected tooling.

## 7. Evidence template
Record date, commit SHA, Node/npm versions, browser/test environment, command, test files, pass/fail/skip counts, coverage, lint/typecheck/build results and exclusions.

## 8. Release acceptance
- [ ] Critical project/editor journeys have automated coverage.
- [ ] Generation and export tests pass.
- [ ] TypeScript, lint and production build pass.
- [ ] Accessibility and responsive checks pass for key screens.
- [ ] No critical test is skipped without approved reason.
- [ ] Test output is retained with release evidence.
