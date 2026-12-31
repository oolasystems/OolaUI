# Oola UI — Documentation Register

**Document ID:** OUI-DOC-001 | **Version:** 1.0 | **Owner:** Oola Systems  
**Baseline:** 28 December 2026 | **Status:** Canonical initial register

## 1. Purpose
This register defines the authoritative Oola UI documentation set. Maintain canonical files in the repository's `docs/` directory. Dated copies and drafts are historical inputs, not competing sources of truth. This is an early-stage baseline; proposed and future items are not implementation claims.

## 2. Canonical documents
| File | Authority | Update trigger |
|---|---|---|
| `README.md` | Entry point, product summary and reading order | Documentation or product summary changes |
| `document-index.md` | Catalogue, authority, ownership and maintenance rules | Documents or governance change |
| `product-checklist.md` | Product scope and feature-level status | Feature added, changed, verified or deferred |
| `design.md` | Personas, workflows, information architecture, editor and code UX | Experience requirements change |
| `architecture.md` | Laravel/MySQL, frontend, generation pipeline, connectors and deployment | Technology or architecture changes |
| `security.md` | Security, privacy, AI, connector and generated-code controls | Threat, provider or control changes |
| `plan.md` | Delivery phases, priorities and release gates | Scope or sequencing changes |
| `api-unit-test.md` | Laravel backend/API test strategy | Backend routes/services/tooling change |
| `web-unit-test.md` | Frontend/editor/generator test strategy | UI, generator or frontend tooling change |

No mobile test document is included because native mobile delivery is not in the initial scope.

## 3. Document authority
| Subject | Authoritative document |
|---|---|
| Product scope/status | `product-checklist.md` |
| UX/personas/workflows | `design.md` |
| Technical architecture/deployment | `architecture.md` |
| Security/privacy/AI/connectors | `security.md` |
| Roadmap/sequencing | `plan.md` |
| Backend tests | `api-unit-test.md` |
| Frontend/editor/generator tests | `web-unit-test.md` |
| Governance | `document-index.md` |

When documents disagree, consult the subject authority, verify whether a newer decision exists, then update all affected documents. Record material technical choices as ADRs when an ADR process is established.

## 4. Product boundaries
Initial product surfaces:
1. **Oola UI web platform:** account/workspace, project management, design editor, component library, preview, code generation, source connectors and export.
2. **Laravel application/API:** authentication, projects, settings, generation records, connector configuration, saved assets and future backend features.

Generated code is an output artifact. It should remain portable and must not require the Oola UI runtime unless explicitly selected.

## 5. Status vocabulary
| Marker | Meaning |
|---|---|
| `[P]` | Production verified with dated evidence |
| `[L]` | Implemented and locally verified |
| `[~]` | Partial implementation or incomplete verification |
| `[?]` | Requires repository/runtime inspection |
| `[ ]` | Not implemented or no reliable evidence |
| `[D]` | Deferred from current scope |
| `[F]` | Future capability |

A screen, route, prompt or test file alone does not prove completion. Record commit, environment, versions, command, results and exclusions for material claims.

## 6. Cross-document updates
| Change | Documents to review |
|---|---|
| New generation capability | Checklist, design, architecture, security, plan, API/Web tests |
| New framework target | Checklist, design, architecture, plan, Web tests |
| New connector/data source | Checklist, design, architecture, security, plan, API/Web tests |
| New AI provider/model | Architecture, security, checklist, plan, API tests |
| New persistent entity | Architecture, security, checklist, API tests |
| Hosting/deployment change | Architecture, security, plan, API/Web tests |
| Feature release | Checklist, applicable tests, plan and release notes |

## 7. Supporting records
Add only when useful and owned: `architecture-decision-records/`, `integration-register.md`, `ai-model-register.md`, `quality-and-operations.md`, `release-notes/`, `generated-code-compatibility.md`. Avoid duplicate roadmaps and feature registers.
