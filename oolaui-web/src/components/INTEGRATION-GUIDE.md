# OolaEdNerve shared component integration guide (P12–P14)

## P12 — Data visualization

Available exports:
- `OolaBarChart` (`data/oola-bar-chart`)
- `OolaDonutChart` (`data/oola-donut-chart`)
- `OolaSparkline` (`data/oola-sparkline`)

Use these for dashboard summaries and trend context. Keep data fetching, authorization, aggregation and business calculations in the owning feature service/page. Pass already-authorized, presentation-ready values into the chart. Charts filter invalid numeric values and provide a textual accessible description/data list.

## P13 — Accessibility primitives

Available exports:
- `OolaSkipLink` — place near the start of the application shell and target the main landmark (default `#main-content`).
- `OolaVisuallyHidden` — provide accessible labels/instructions without visual text.
- `OolaLiveRegion` — announce asynchronous status updates; use `politeness="assertive"` only for urgent errors.

The consuming shell must provide a matching main landmark, for example `<main id="main-content">`. Continue to use semantic headings, labels, native controls, visible focus states, and reduced-motion support. These primitives do not replace keyboard and screen-reader testing.

## P14 — Integration and migration boundary

The uploaded source includes an established `src/shared/crud` layer (`DataTable`, `FilterSelect`, `PaginationControls`) already used by many feature pages. It has its own legacy class names and API contracts. The Oola component library is now available through `src/components/index.ts`, but replacing those shared CRUD exports wholesale would risk changing layout, styling and page behaviour across many modules.

Recommended compatibility-first mapping:
| Existing shared CRUD | Oola component | Migration guidance |
| --- | --- | --- |
| `DataTable` | `OolaDataTable` | Migrate page-by-page; map `rows` to `data`, `rowKey` to `getRowKey`, and each column `render` callback. Verify empty/loading/error states and row interactions. |
| `FilterSelect` | `OolaDropdown` / `OolaMultiSelect` | Choose based on single vs multiple selection; preserve the current filter state and URL/query behaviour. |
| `PaginationControls` | `OolaPagination` | Confirm page numbering, total counts, page-size behaviour and loading guards before replacing. |

Migration rules:
1. Keep API calls, permissions, validation schemas and domain-specific rules in their existing feature modules.
2. Migrate one module/page at a time; do not replace all controls with a global search-and-replace.
3. Preserve existing test selectors and accessibility labels where they are relied on by tests or automation.
4. Compare desktop and mobile layouts before deleting legacy CSS.
5. Remove old styles only after all consumers have migrated and regression tests pass.

## Verification checklist

- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] Run the existing Vitest suite.
- [ ] Keyboard-only pass: skip link, dialogs, menus, command palette, tables and form controls.
- [ ] Screen-reader pass: headings, form errors, live announcements, chart summaries and table selection.
- [ ] Responsive pass at narrow mobile, tablet and desktop widths.
- [ ] Reduced-motion pass with the operating-system preference enabled.
- [ ] Per-module visual and workflow regression checks before removing legacy components/styles.

This guide documents the safe integration boundary; it does not claim that every existing module has already been migrated.
