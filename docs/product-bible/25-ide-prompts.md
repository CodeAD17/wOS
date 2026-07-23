# 25 IDE Prompts

Use these prompts with Codex, Cursor, Antigravity, or another IDE agent.

## Master Rule

Always tell the IDE to read the Product Bible first.

```text
Read docs/product-bible and docs/adr completely before writing code.

You are building wOS, the WebOvens Client Engineering Operating System.

Follow the product, UX, database, API, component, design system, folder structure, and engineering rules docs.

Do not build a landing page.
Build the actual product experience.
Do not overwrite unrelated user work.
Run available checks after implementation.
```

## Phase 0 Prompt: Stabilize Prototype

```text
Read docs/product-bible/24-full-build-plan.md.

Implement Phase 0 only.

Fix lint and build issues in the current Next.js app:
- remove unused imports
- replace any types with specific types
- fix the font setup so the app can build without network access
- keep the current visual design intact

Do not add new product features yet.
Run npm run lint and npm run build.
Explain every changed file.
```

## Phase 1 Prompt: Product Shell

```text
Read docs/product-bible and docs/adr completely.

Implement Phase 1 from docs/product-bible/24-full-build-plan.md.

Build the real wOS product shell:
- stable sidebar navigation
- top trust metrics
- workspace home
- project command center
- right intelligence panel
- route placeholder pages for all primary sections
- empty/loading/error states

Use the existing Next.js app structure.
Do not use mock routes that 404.
Do not build a landing page.
Run lint and build.
```

## Phase 2 Prompt: Data Model And Local State

```text
Read docs/product-bible/13-database.md, 21-folder-structure.md, and 22-engineering-rules.md.

Implement Phase 2 from docs/product-bible/24-full-build-plan.md.

Create typed domain models and local repository/state modules for:
- Project
- Canvas
- Node
- Connection
- Requirement
- Decision
- Task
- AIRecommendation

Replace fragile mock-only wiring with structured seed data and local persistence suitable for prototype mode.

Run lint and build.
```

## Phase 3 Prompt: Discovery Engine

```text
Read docs/product-bible/08-user-flows.md and 11-discovery-engine.md.

Implement Phase 3 from docs/product-bible/24-full-build-plan.md.

Build the discovery engine:
- question groups
- answer form
- missing answer detection
- discovery summary
- suggested canvas nodes
- requirement priority states

Keep the UI consistent with docs/product-bible/17-design-system.md.
Run lint and build.
```

## Phase 4 Prompt: Canvas MVP

```text
Read docs/product-bible/11-discovery-engine.md, 16-components.md, and ADR 0001.

Implement Phase 4 from docs/product-bible/24-full-build-plan.md.

Make the canvas real:
- add node
- edit node
- delete node with confirmation
- drag node
- select node
- connect nodes
- delete connection
- node inspector
- missing dependency warnings
- save/load canvas state

The canvas is the source of truth.
Run lint and build.
```

## Phase 5 Prompt: AI Copilot MVP

```text
Read docs/product-bible/12-ai-copilot.md, 19-ai-memory.md, and ADR 0002.

Implement Phase 5 from docs/product-bible/24-full-build-plan.md.

Build the AI Copilot MVP:
- context builder
- project/canvas analysis endpoint
- recommendation cards
- accept/reject recommendation flow
- convert recommendation to decision/task/node suggestion
- client-friendly and internal explanation modes

AI must never modify state without confirmation.
Run lint and build.
```

## Phase 6 Prompt: Database And Auth

```text
Read docs/product-bible/13-database.md, 14-backend.md, and 22-engineering-rules.md.

Implement Phase 6 from docs/product-bible/24-full-build-plan.md.

Add database and auth foundation:
- schema
- migrations
- user roles
- clients
- projects
- permissions
- server-side data access

Ask before choosing an external provider if none is configured.
Run lint, build, and any database checks.
```

## Phase 7 Prompt: API And Backend

```text
Read docs/product-bible/14-backend.md and 15-api.md.

Implement Phase 7 from docs/product-bible/24-full-build-plan.md.

Create backend services and API/server actions:
- ProjectService
- DiscoveryService
- CanvasService
- AIService
- DecisionService
- DeliveryService
- BusinessService
- IntegrationService

Validate inputs and enforce permissions.
Run lint and build.
```

## Phase 8 Prompt: Decisions And Collaboration

```text
Read docs/product-bible/08-user-flows.md, 13-database.md, and docs/adr.

Implement Phase 8 from docs/product-bible/24-full-build-plan.md.

Build decisions and collaboration:
- decision records
- approval/rejection flow
- comments
- internal/client visibility
- activity feed
- links to nodes/tasks/proposals

Run lint and build.
```

## Phase 9 Prompt: Business And Proposal

```text
Read docs/product-bible/03-feature-map.md, 12-ai-copilot.md, and 13-database.md.

Implement Phase 9 from docs/product-bible/24-full-build-plan.md.

Build the business/proposal system:
- proposal builder
- scope summary
- phase breakdown
- investment range
- assumptions
- scope change impact
- approval state

Run lint and build.
```

## Phase 10 Prompt: Client Airlock

```text
Read docs/product-bible/08-user-flows.md and 03-feature-map.md.

Implement Phase 10 from docs/product-bible/24-full-build-plan.md.

Build the client airlock:
- client invite/magic-link style entry
- onboarding checklist
- access checklist
- asset collection
- contract/payment readiness
- kickoff readiness score

Run lint and build.
```

## Phase 11 Prompt: Delivery Visibility

```text
Read docs/product-bible/03-feature-map.md and 10-workspace.md.

Implement Phase 11 from docs/product-bible/24-full-build-plan.md.

Build delivery visibility:
- sprint dashboard
- tasks
- blockers
- QA progress
- deployment status
- client updates
- timeline confidence

Run lint and build.
```

## Phase 12 Prompt: Integrations

```text
Read docs/product-bible/20-integrations.md, 14-backend.md, and 15-api.md.

Implement Phase 12 from docs/product-bible/24-full-build-plan.md.

Build integration foundations:
- provider connection model
- GitHub sync shell
- Linear sync shell
- Vercel sync shell
- Stripe sync shell
- webhook handling
- integration event log

Do not hardcode secrets.
Run lint and build.
```

## Phase 13 Prompt: AI Memory

```text
Read docs/product-bible/19-ai-memory.md and ADR 0003.

Implement Phase 13 from docs/product-bible/24-full-build-plan.md.

Build AI memory and project intelligence:
- memory records
- memory source references
- project summary generation
- health score calculation
- risk model
- timeline confidence model

Run lint and build.
```

## Phase 14 Prompt: Production Hardening

```text
Read docs/product-bible/22-engineering-rules.md and 26-completion-checklist.md.

Implement Phase 14 from docs/product-bible/24-full-build-plan.md.

Harden the app:
- tests
- error states
- loading states
- accessibility
- responsive behavior
- security review
- performance review
- monitoring hooks

Run all available checks.
```

## Phase 15 Prompt: Launch

```text
Read docs/product-bible/24-full-build-plan.md and 26-completion-checklist.md.

Implement Phase 15 launch preparation:
- production deployment readiness
- demo client project
- internal onboarding docs
- client invite QA
- backup/export strategy
- final launch checklist

Run all checks and summarize remaining risks.
```

