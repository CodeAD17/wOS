# 07 Information Architecture

This file defines the structure of wOS so Codex does not invent pages, hierarchy, or routing.

## Product Shell

wOS is organized as an operating system with persistent navigation and contextual work areas.

The shell has four permanent regions:

1. Left sidebar navigation
2. Top project intelligence bar
3. Main work surface
4. Right contextual intelligence panel

## Primary Routes

### `/`

Workspace home. Shows active projects, health, recent activity, and next actions.

### `/projects`

All projects list. Used by internal WebOvens team.

### `/projects/:projectId`

Project command center. Default project route.

### `/projects/:projectId/discovery`

Structured discovery intake and requirements capture.

### `/projects/:projectId/canvas`

Interactive scoping canvas. This is the core product experience.

### `/projects/:projectId/ai`

AI Copilot workspace for project analysis, recommendations, proposal drafts, and architecture review.

### `/projects/:projectId/delivery`

Delivery visibility: sprint, tasks, commits, deployments, blockers, QA, release readiness.

### `/projects/:projectId/decisions`

Decision records, approvals, open questions, and client confirmations.

### `/projects/:projectId/business`

Proposal, scope, pricing, payment readiness, contract readiness, and retainer state.

### `/projects/:projectId/airlock`

Client onboarding airlock after deal intent.

### `/projects/:projectId/settings`

Project settings, members, integrations, permissions, and data controls.

## Secondary Routes

### `/clients`

Client accounts and organizations.

### `/automations`

Automation rules, triggers, jobs, and integration events.

### `/integrations`

Connected external tools.

### `/settings`

Workspace settings.

## Page Hierarchy

Workspace contains many Projects.

Each Project contains:

- Discovery records
- Canvas
- Nodes
- Connections
- AI analyses
- Decisions
- Timeline
- Tasks
- Comments
- Proposals
- Invoices
- Deployments
- Integrations
- AI memory

## Source Of Truth Hierarchy

1. Project is the commercial container.
2. Canvas is the scope source of truth.
3. Nodes are the requirement units.
4. Connections define dependencies.
5. AI analyses explain risks and next actions.
6. Decisions lock assumptions.
7. Proposal converts scope into commercial terms.
8. Delivery tracks execution.

## Client vs Internal Views

### Client View

Client sees:

- Workspace
- Discovery
- Canvas
- AI explanations
- Decisions
- Airlock
- Delivery status
- Business status

Client does not see:

- Internal notes by default
- Raw estimation internals
- Private automation logs
- Sensitive integration tokens

### Internal View

Internal team sees all project data, including:

- Internal risk notes
- Private comments
- Cost models
- AI prompt/debug traces
- Integration logs
- Implementation tasks

## Information Density Rules

- Important state must be visible without opening modals.
- Modals are only for focused actions, not navigation.
- Every primary page must show project identity, health, and next action.
- The canvas must remain visually central.
- The AI panel must always relate to the current page context.

