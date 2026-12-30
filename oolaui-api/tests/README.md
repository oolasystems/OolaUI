# Oola UI API test organization

Tests are grouped by the current domain / future microservice ownership:

- `Feature/Identity/` — identity users, authentication and Sanctum session behaviour.
- `Feature/Platform/` — public website routes and public enquiry APIs.
- `Feature/Studio/` — templates, pages, design tokens, themes and exports.
- `Unit/` — isolated unit tests (add domain subfolders when real unit tests exist).

Database assertions intentionally use the existing microservice-prefixed tables:
`identity_*`, `platform_*`, and `studio_*`.

No migrations, models, controllers, routes, database tables or production data are
changed by this test-organization refactor.
