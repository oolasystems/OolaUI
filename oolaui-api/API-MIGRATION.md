# Oola UI — Backend API migration

## Summary
- Studio endpoints are now defined in `routes/api.php` under `/api/v1`.
- `routes/web.php` retains public website pages and legacy HTML contact/demo form handlers. Studio Blade endpoints are no longer registered.
- Laravel Sanctum is configured for first-party SPA cookie/session authentication.
- `IdentityUser` uses Sanctum's `HasApiTokens` trait for future token integrations. Browser SPA authentication uses the session guard, not bearer tokens.
- Existing database tables, migrations, seeders, Eloquent models and domain services are retained.

## Install Sanctum
The uploaded source archive did not contain Sanctum. The dependency is added to `composer.json`; refresh the lock file in the project environment:

```bash
composer update laravel/sanctum
php artisan route:list --path=api
php artisan test
```

Cookie-based SPA authentication does not require Sanctum's personal access token table. Do not run `migrate:fresh`. If personal access tokens are needed later, publish and run Sanctum's token migration separately.

## Browser SPA authentication
1. `GET https://oolaui-api.oolasystems.com/sanctum/csrf-cookie` with credentials enabled.
2. `POST /api/v1/auth/login` with JSON credentials and the XSRF token header.
3. `GET /api/v1/auth/me` to restore/check the authenticated session.
4. `POST /api/v1/auth/logout` to end the session.

The frontend must send `credentials: 'include'` and the `X-XSRF-TOKEN` header (read and URL-decode the `XSRF-TOKEN` cookie) on state-changing requests. Browsers supply the Origin header which Sanctum uses to identify first-party SPA requests.

## Production environment
Set the following in the API `.env` (adjust local entries for the actual frontend dev port):

```dotenv
SANCTUM_STATEFUL_DOMAINS=localhost:5173,127.0.0.1:5173,oolaui.oolasystems.com
SESSION_DOMAIN=.oolasystems.com
SESSION_SECURE_COOKIE=true
SESSION_SAME_SITE=lax
CORS_ALLOWED_ORIGINS=https://oolaui.oolasystems.com
```

Keep CORS credentials enabled and use explicit allowed origins, never `*`. Both subdomains must use HTTPS. Confirm MilesWeb supports the required cookie/session behaviour and rebuild cached configuration after environment changes.

## Endpoint inventory

| Area | Endpoint | Access |
|---|---|---|
| Authentication | `POST /api/v1/auth/login` | Public, throttled |
| Authentication | `GET /api/v1/auth/me` | Sanctum |
| Authentication | `POST /api/v1/auth/logout` | Sanctum |
| Pages | `GET, POST /api/v1/pages` | Sanctum |
| Pages | `GET, PUT, PATCH, DELETE /api/v1/pages/{page}` | Sanctum |
| Templates | `GET, POST /api/v1/templates` | Sanctum |
| Templates | `GET, PUT, PATCH, DELETE /api/v1/templates/{template}` | Sanctum |
| Templates | `POST /api/v1/templates/{template}/duplicate` | Sanctum |
| Design tokens | `GET, POST /api/v1/design-token-sets` | Sanctum |
| Design tokens | `POST /api/v1/design-token-groups` | Sanctum |
| Design tokens | `POST /api/v1/design-tokens` | Sanctum |
| Design tokens | `PUT, DELETE /api/v1/design-tokens/{token}` | Sanctum |
| Themes | `POST /api/v1/design-themes` | Sanctum |
| Themes | `POST /api/v1/design-themes/{theme}/values` | Sanctum |
| Themes | `GET /api/v1/design-themes/{theme}/export/{format}` | Sanctum |
| Public enquiry | `POST /api/v1/contact`, `POST /api/v1/request-demo` | Public, throttled |

## Compatibility notes
- Legacy public Blade contact/demo form handlers remain temporarily in `web.php`; JSON equivalents are also available under `/api/v1`.
- Studio Blade routes are removed from `web.php`. Original Blade controllers/views remain as migration reference but are no longer registered as Studio routes.
- API validation errors use Laravel's standard JSON `422` response. Unauthenticated API requests return JSON `401`.
- No database schema migration was introduced.
