# Oola UI shared component library

Components are organised by responsibility:

- `controls/` — form and input controls
- `data/` — tables, pagination and visualisations
- `display/` — avatars, timelines and description lists
- `feedback/` — alerts, dialogs, progress and status
- `layout/` — cards, tabs, drawers and form sections
- `navigation/` — menus, breadcrumbs, trees and command palette

Import from `src/components` (for example, `import { OolaButton } from '../../components'`).
The library has been added as a reusable foundation. Migrate existing Studio pages incrementally;
do not replace existing page controls globally. The source package does not include component
CSS, so style integration should use Oola UI design tokens and be verified per component before
adoption. PWA helper components are intentionally excluded from the barrel because they require
application-specific PWA dependencies.
