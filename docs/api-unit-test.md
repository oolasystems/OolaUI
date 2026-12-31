# Oola UI Laravel API — Unit and Integration Test Strategy

**Version:** 1.0 | **Framework:** Laravel testing with PHPUnit or Pest, as confirmed by repository  
**Status:** Target strategy; no existing test suite is implied

## 1. Purpose
Define backend tests for authentication, project ownership, assets, generation orchestration, connectors, quotas and future backend capabilities.

## 2. Test levels
- **Unit:** pure services, validators, usage calculations, design IR validation and adapter selection.
- **Feature/API:** HTTP routes, authentication, authorization, validation, persistence and response contracts.
- **Integration:** database, storage, AI provider and connector adapters using fakes/sandboxes.
- **Security:** cross-user access, upload abuse, token exposure, rate limits, prompt boundaries and export authorization.
- **Operational:** cron/queue behavior, retries, timeouts, cleanup and backup/restore.

## 3. Priority inventory
| Priority | Area | Required checks |
|---|---|---|
| P0 | Authentication | Registration, login/logout, recovery, rate limits and session expiry |
| P0 | Project ownership | Cross-user read/write/delete/export denial |
| P0 | File storage | MIME/content validation, limits, private downloads and path traversal |
| P1 | Generation orchestration | Job lifecycle, retries, idempotency, timeout and failure persistence |
| P1 | AI adapters | Structured output validation, provider errors, usage and secret isolation |
| P1 | Design persistence | IR validation, versioning, save/restore and ownership |
| P1 | Usage/quotas | Limit enforcement, cost accounting and concurrency |
| P2 | Figma/GitHub | OAuth state, scopes, refresh, revocation and authorization |
| P2 | URL/OpenAPI/Storybook | SSRF protection, size limits, parser validation and safe failure |
| P3 | Administration | Provider settings, user management, audit and health |
| Future | Backend generation | Generated migrations/routes/tests remain review-only |

## 4. Required assertions

### Authentication and authorization
- Unauthenticated requests are rejected.
- User A cannot access User B's project, assets, generations or exports.
- Project membership is checked on every resource route.
- Disabled users and revoked sessions cannot initiate work.

### Uploads and exports
- Invalid extension/MIME/content combinations are rejected.
- Oversized files and unsafe archives are rejected.
- Storage names are generated server-side.
- Unauthorized downloads return safe errors.
- Export archives cannot contain path traversal entries or secrets.

### Generation
- Invalid IR is rejected before provider invocation.
- Provider timeout/rate-limit errors create safe failure states.
- Retries do not create unintended duplicate jobs.
- Generated output is associated with the correct project/version.
- Usage/quota records remain consistent.
- Provider keys and credentials never appear in responses/logs.

### Connectors
- OAuth state is validated and scopes are least-privilege.
- Token refresh/revocation are handled.
- Connector actions are project/user authorized.
- URL import blocks localhost, private IP ranges and unsafe redirects.

## 5. Test data and isolation
Use synthetic projects, users and design documents. Do not use customer source repositories, private design files or production credentials. Use Laravel fakes for storage, queues, mail and HTTP providers where appropriate.

## 6. Execution commands
Confirm actual scripts and framework first. Typical commands:

```bash
php artisan test
php artisan test --testsuite=Feature
php artisan test --filter=Project
php artisan test --filter=Generation
```

Run targeted tests, related suites, then full suite. Record PHP/Laravel/database versions and environment.

## 7. Evidence register
For each run record date, commit SHA, environment, PHP/database versions, exact command, pass/fail/skip counts, assertions, duration, coverage and exclusions.

## 8. Release gates
- [ ] Authentication and project ownership tests pass.
- [ ] Cross-user access is denied for all project resources.
- [ ] Upload/export security tests pass.
- [ ] Generation retries and failures are safe.
- [ ] AI/connector credentials are not exposed.
- [ ] Quotas and usage accounting are enforced.
- [ ] Targeted and full API suites pass.
- [ ] Production smoke and backup/restore evidence is recorded.
