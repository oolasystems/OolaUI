# Oola UI Web — React + Vite

React + TypeScript frontend migration baseline for the existing Oola UI Laravel application.

## Development

```bash
npm ci
cp .env.example .env.local
npm run dev
```

## Production build

```bash
npm run lint
npm run build
```

Deploy the generated `dist/` directory to the `oolaui.oolasystems.com` document root. Configure the web server to serve `index.html` for client-side routes.

## Current migration coverage

- Public marketing landing page and branded hero/Studio preview.
- Studio authentication screen presentation.
- Studio shell and navigation.
- Design Token Architecture screen, token filtering and local draft interactions.
- Template Gallery, region composer and live layout preview.
- Page Designer toolbox, canvas selection, property editing and component reordering.
- Centralized credentialed API client and API endpoint registry.

## Backend integration status

The uploaded Laravel project currently implements login, templates, pages and design-token operations through Laravel web routes and Blade views. It does not yet expose the corresponding JSON REST endpoints. The React screens therefore reproduce the interface and client-side interactions, while persistence/authentication calls are deliberately not faked. The API client and endpoint registry are prepared for the next backend API phase.

For Sanctum SPA authentication, the backend must configure stateful domains, session cookies, CORS credentials and CSRF handling. Do not enable cross-origin credentialed requests until these settings are deployed and verified.

## Styling

Canonical styles are organized under `src/styles/`:

- `tokens.css` — design tokens and theme foundation.
- `global.css` — reset, typography, form and common utilities.
- `public.css` — public marketing and information pages.
- `studio.css` — authenticated Studio shell, editor and management screens.

The original Laravel CSS remains unchanged in `oolaui-api/resources/css/`; the React styles are consolidated and organized independently.


## Frontend architecture conventions

- `src/types/<entity>.ts` contains domain/entity contracts and create/update input types.
- `src/services/<entity>-service.ts` contains the typed API operations for that entity.
- `src/services/api.ts` is the only shared HTTP transport layer; feature components should call entity services rather than `fetch` directly.
- `src/types/index.ts` and `src/services/index.ts` provide convenient public exports.
- Entity service methods use the Laravel API resource response conventions (`{ data: ... }` and `{ data: [...] }`). Confirm endpoint availability and response envelopes against the Laravel API before connecting screens; this frontend package does not add or imply backend endpoints.

## Frontend tests

Vitest + React Testing Library + jsdom are used for unit and component tests.

```bash
npm install
npm run test
npm run test:watch
npm run test:coverage
```

Tests live next to the feature/service they cover in `__tests__` directories. Prefer testing observable user behaviour and service HTTP contracts rather than component implementation details. Add regression tests for every bug fix and cover authentication, validation, permissions, CRUD workflows and API failures as those features are connected.
