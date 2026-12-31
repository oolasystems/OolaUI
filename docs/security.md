# Oola UI — Security, Privacy and Secure Operations Standard

**Document ID:** OUI-SEC-001 | **Version:** 1.0 | **Classification:** Internal  
**Owner:** Oola Systems | **Applies to:** Laravel, MySQL, React, AI providers, connectors, uploads, generated code, preview and hosting

> This document defines the target security baseline. It does not certify implementation. Track evidence separately.

## 1. Security objectives
Protect accounts, projects, design assets and generated source; prevent unauthorized access; protect provider credentials; treat prompts, imported files and generated code as untrusted; minimize data sent to AI providers; and maintain traceability.

## 2. Principles
- Deny by default and least privilege.
- Authenticate and authorize every protected request.
- Verify project ownership/membership on every read, write, download and export.
- Keep provider credentials server-side.
- Validate all input, uploads and generated output.
- Use HTTPS in production.
- Frontend hiding is not access control.

## 3. Identity and sessions
Use Laravel-supported secure authentication. Hash passwords securely, rate-limit authentication and recovery, use expiring single-use tokens, protect sessions/cookies, apply CSRF controls where applicable and revoke sessions after compromise or credential reset. Never log passwords, session identifiers or tokens. Select the exact auth mechanism after confirming origin/deployment topology.

## 4. Project isolation
Every project, page, asset, generation and export must be scoped to an authorized user/project. Never trust a browser-supplied project ID without server-side ownership checks. If collaboration is introduced, define owner/editor/viewer roles and test them before release. Admin access must be explicit and audited.

## 5. File and asset security
- Allow-list extension and MIME/content combinations.
- Enforce size, dimensions and archive expansion limits.
- Generate server-side filenames and storage paths.
- Store uploads privately/outside public web root.
- Reject path traversal, archive bombs, malformed/active SVG and unsafe content.
- Sanitize or rasterize SVG previews as appropriate.
- Use authorized downloads and scan files where feasible.
- Do not expose private assets through guessable URLs.

## 6. AI and prompt security
Treat prompts and imported documents as untrusted data, not instructions to override platform policy. Do not send passwords, API keys, OAuth tokens or unrelated confidential data to models. Review provider retention, training, region and logging terms. Validate structured output against schemas. Require user review before applying model-generated design/code. Do not allow model output to trigger privileged tools, shell commands or deployments.

## 7. Generated-code safety
Generated source is untrusted:
- Never execute it on the Laravel production host.
- Never run arbitrary package install scripts on shared hosting.
- Do not embed platform secrets, cookies or tokens in generated output.
- Validate archive paths and contents before export.
- If preview execution is added, isolate it on a separate sandboxed origin/runtime with resource limits, restrictive CSP, no production cookies and no privileged network access.
- Static checks do not prove code is secure or production-ready.

## 8. Connector security
Use official APIs/OAuth where available, request minimum scopes, encrypt tokens at rest, support revoke/disconnect, keep tokens out of responses/logs/generated code, audit connector actions and re-check authorization before import/export. Do not scrape private pages or bypass provider controls.

## 9. Application/API security
Validate server-side; use parameterized DB access; protect against SQL injection, XSS, CSRF, SSRF, IDOR, mass assignment and unsafe deserialization. Apply request/upload/pagination limits, restrictive CORS, security headers and reviewed CSP. Rate-limit generation and connector endpoints. Keep secrets out of source and frontend build variables.

## 10. Privacy and data governance
Classify project data as public, internal, confidential or highly confidential. Define purpose, provider handling, retention, export/deletion, backup expiry, connector token deletion and support-log handling. Use synthetic/redacted data in tests. Do not send customer source code to AI providers without clear user authorization and provider review.

## 11. Hosting security
Keep `.env` and backups outside public root; use least-privilege DB credentials; enforce HTTPS; protect hosting/GitHub access with MFA where available; protect deployment secrets; verify backup/restore; confirm MilesWeb controls; do not expose logs, dumps or archives.

## 12. Security verification
Test cross-user project access denial, asset download authorization, connector token secrecy/revocation, malicious upload rejection, prompt injection boundaries, archive path traversal, rate limits, CSRF/session behavior, preview isolation and absence of secrets in generated output/browser bundles.

## 13. Production release gate
Verify project ownership/download authorization, connector protection and revocation, upload validation, provider data handling, safe generated-code handling, HTTPS/secrets/backups, security tests and operational evidence. This document is not a certification or legal-compliance statement.
