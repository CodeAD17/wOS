# 24 Full Build Plan

This is the complete execution plan for building wOS from prototype to production-ready product.

No documentation can make the project 100% complete by itself. A real 100% build also requires external decisions and credentials: database provider, auth provider, AI provider, deployment target, Stripe account, GitHub app, Linear workspace, Vercel account, Slack workspace, and real client data.

This file defines the build phases so Codex or an IDE agent can implement wOS without guessing the order.

## Current State

The current codebase is a v0 prototype shell.

Already started:

- Product Bible docs
- App shell
- Sidebar
- Top metrics bar
- Workspace home
- Project command center
- Static canvas page
- Draggable/selectable canvas nodes
- Static right AI panel
- Mock project data

Not yet real:

- Database
- Auth
- API
- Real project CRUD
- Real canvas CRUD
- Discovery engine
- AI engine
- Proposal generation
- Client airlock
- Delivery system
- Integrations
- Permissions
- Tests
- Production deployment

## Phase 0: Stabilize Prototype

Goal: Make the current prototype clean, buildable, and safe to extend.

Build:

- Fix lint errors.
- Remove unused imports.
- Replace `any` types.
- Remove external font network dependency or use local/system fonts.
- Confirm `npm run lint` passes.
- Confirm `npm run build` passes.

Done when:

- The current app builds successfully.
- The prototype can be opened without runtime errors.

## Phase 1: Product Shell

Goal: Build the real wOS app shell.

Build:

- Sidebar navigation
- Top trust metrics
- Workspace home
- Project command center
- Right intelligence panel
- Responsive desktop layout
- Empty/loading/error states
- Route placeholders for all primary sections

Routes:

- `/`
- `/projects`
- `/projects/:projectId`
- `/projects/:projectId/discovery`
- `/projects/:projectId/canvas`
- `/projects/:projectId/ai`
- `/projects/:projectId/delivery`
- `/projects/:projectId/decisions`
- `/projects/:projectId/business`
- `/projects/:projectId/airlock`
- `/automations`
- `/integrations`
- `/settings`

Done when:

- Every sidebar item opens a real page.
- Pages share one consistent shell.
- The product feels like an operating system, not a landing page.

## Phase 2: Data Model And Local State

Goal: Replace fragile mock data with structured local data.

Build:

- Typed domain models
- Project repository abstraction
- Canvas state model
- Node and connection operations
- Local persistence for prototype mode
- Seed project data

Done when:

- Project, nodes, connections, decisions, tasks, and recommendations are typed.
- Canvas changes persist locally during prototype development.

## Phase 3: Discovery Engine

Goal: Turn vague client input into structured scope.

Build:

- Discovery question groups
- Answer saving
- Missing answer detection
- Discovery summary
- Suggested canvas nodes from discovery
- Requirement priority states

Done when:

- A client can complete discovery.
- wOS can generate a first scope summary and suggested nodes.

## Phase 4: Canvas MVP

Goal: Make the canvas the real source of truth.

Build:

- Add node
- Edit node
- Delete node with confirmation
- Drag node
- Select node
- Connect nodes
- Delete connection
- Node inspector
- Complexity/risk fields
- Missing dependency warnings
- Canvas save/load

Done when:

- A real project scope can be created and edited on the canvas.
- Nodes and connections persist.

## Phase 5: AI Copilot MVP

Goal: Add the first real AI analysis loop.

Build:

- AI context builder
- Project/canvas analysis endpoint
- Recommendation cards
- Accept/reject recommendation flow
- Convert recommendation to decision/task/node suggestion
- Client-friendly explanation mode
- Internal technical explanation mode

Done when:

- AI can analyze a project and produce useful recommendations.
- AI never changes state without confirmation.

## Phase 6: Database And Auth

Goal: Move from prototype to real multi-user app.

Build:

- Database schema
- Migrations
- Auth
- User roles
- Client organizations
- Project membership
- Permission checks
- Server-side data access

Done when:

- Users can sign in.
- Projects persist in the database.
- Clients only see their assigned projects.

## Phase 7: API And Backend Services

Goal: Create the server foundation.

Build:

- ProjectService
- DiscoveryService
- CanvasService
- AIService
- DecisionService
- DeliveryService
- BusinessService
- IntegrationService
- Route handlers or server actions
- Input validation
- Typed errors

Done when:

- UI no longer depends on mock data.
- Main product flows use server-backed operations.

## Phase 8: Decisions And Collaboration

Goal: Capture approvals and project truth.

Build:

- Decision records
- Approval/rejection flow
- Comments
- Internal vs client visibility
- Linked node/task/proposal context
- Activity feed

Done when:

- Major project decisions are auditable and linked to scope.

## Phase 9: Business And Proposal System

Goal: Convert scope into commercial clarity.

Build:

- Proposal builder
- Scope summary
- Phase breakdown
- Investment range
- Assumptions
- Change request impact
- Proposal approval state
- Invoice/payment readiness placeholders

Done when:

- wOS can generate and edit a client-ready proposal from project scope.

## Phase 10: Client Airlock

Goal: Turn accepted scope into structured onboarding.

Build:

- Magic-link client entry or client invite
- Onboarding checklist
- Access checklist
- Asset collection
- Contract/payment readiness
- Kickoff readiness score

Done when:

- Client can complete onboarding without messy back-and-forth.

## Phase 11: Delivery Visibility

Goal: Reduce client anxiety after payment.

Build:

- Sprint dashboard
- Task status
- Blockers
- QA progress
- Deployment status
- Client updates
- Timeline confidence

Done when:

- Client can see what is happening without asking for manual updates.

## Phase 12: Integrations

Goal: Connect wOS to real operating tools.

Build:

- GitHub sync
- Linear sync
- Vercel deployment sync
- Stripe invoice/payment sync
- Slack notifications
- Notion/Google references
- Webhook handling
- Integration logs

Done when:

- wOS reflects real project activity from external systems.

## Phase 13: AI Memory And Project Intelligence

Goal: Make wOS feel like a project digital twin.

Build:

- AI memory storage
- Meeting memory
- Decision memory
- Architecture memory
- Delivery memory
- Health score calculation
- Risk model
- Timeline confidence model
- Project summary generation

Done when:

- AI understands project history and gives context-aware recommendations.

## Phase 14: Production Hardening

Goal: Make wOS reliable enough for serious client use.

Build:

- Tests
- Error handling
- Loading states
- Audit logs
- Rate limits
- Security review
- Accessibility pass
- Responsive pass
- Performance pass
- Deployment pipeline
- Monitoring

Done when:

- wOS can be used by real clients with confidence.

## Phase 15: Launch

Goal: Ship v1 of wOS.

Build:

- Production deployment
- Demo client project
- Internal onboarding docs
- Client invite flow
- Backup/export strategy
- Launch QA checklist

Done when:

- WebOvens can use wOS with a real high-ticket client.

