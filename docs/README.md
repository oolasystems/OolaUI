# Oola UI — Product and Engineering Documentation

**Product:** Oola UI — AI-assisted visual design and frontend code-generation platform  
**Owner:** Oola Systems  
**Documentation baseline:** 28 December 2026  
**Status:** Initial working baseline; update as decisions and implementation progress.

Oola UI helps users transform product ideas, prompts and visual references into editable interface designs and frontend source code. The first release focuses on frontend design and code generation. Backend code generation is a later capability.

## Start here
1. `document-index.md` — canonical document register and governance.
2. `product-checklist.md` — product scope and feature delivery register.
3. `design.md` — personas, workflows, editor, component library and generated-code UX.
4. `architecture.md` — Laravel/MySQL platform, frontend strategy, generation pipeline, connectors and deployment.
5. `security.md` — security, privacy, AI safety and generated-code handling.
6. `plan.md` — phases, dependencies, milestones and release gates.
7. `api-unit-test.md` — Laravel backend/API test strategy.
8. `web-unit-test.md` — frontend, editor, preview and generated-code test strategy.

## Product direction
- Product URL: `https://oolaui.oolasystems.com/`
- Hosting: Oola Systems' MilesWeb Premium plan, subject to verification of actual plan limits.
- Backend: PHP / Laravel.
- Database: MySQL-compatible database available on the hosting plan.
- Oola UI frontend: React + TypeScript + Vite is the proposed initial platform stack.
- Initial generated output: React.js.
- Planned generated-code targets: Vue.js and Angular after their adapters pass acceptance.
- Initial focus: frontend design, component composition, visual editing, preview and code generation.
- Future scope: backend/API code generation, subject to separate design and security review.

**Important distinction:** React + Vite is the proposed implementation framework for the Oola UI platform. React, Vue and Angular are output targets offered by the code generator; these are separate decisions.

## Cost and hosting principles
Prefer a Laravel application and frontend build deployed under the same subdomain, with compiled frontend assets served by Laravel/web server. Avoid separate paid frontend hosting or extra infrastructure unless a measured requirement justifies it. Verify MilesWeb Premium limits before selecting queues, long-running workers, preview sandboxes or storage strategies.

## Source of truth
- Product scope/status: `product-checklist.md`
- UX and product behavior: `design.md`
- Technology/architecture/deployment: `architecture.md`
- Security/privacy: `security.md`
- Delivery plan: `plan.md`
- Backend tests: `api-unit-test.md`
- Frontend tests: `web-unit-test.md`
- Governance: `document-index.md`

Documentation describes intended behavior, not implementation evidence. Update status only after inspecting code and recording test/deployment evidence.
