# 14 Backend

The backend should be organized around domain services, not random route handlers.

## Domain Services

### ProjectService

Responsibilities:

- Create project
- Update project
- Calculate project health
- Manage project phase
- Fetch project command center data

### DiscoveryService

Responsibilities:

- Save discovery answers
- Generate discovery summary
- Detect missing answers
- Convert discovery into suggested nodes

### CanvasService

Responsibilities:

- Create canvas
- Add/update/delete nodes
- Add/update/delete connections
- Validate canvas consistency
- Export scope map

### AIService

Responsibilities:

- Build AI context
- Run analysis
- Create recommendations
- Generate proposal drafts
- Summarize project memory

### DecisionService

Responsibilities:

- Create decision
- Request approval
- Approve/reject decision
- Link decision to node/task/proposal

### DeliveryService

Responsibilities:

- Track sprint state
- Sync tasks
- Sync commits
- Sync deployments
- Calculate delivery readiness

### BusinessService

Responsibilities:

- Generate proposal
- Track proposal versions
- Track invoices
- Track payment readiness

### IntegrationService

Responsibilities:

- Connect provider
- Store provider config
- Sync events
- Normalize provider data

## Repositories

Each major table should have a repository or typed data access layer.

Recommended:

- ProjectRepository
- CanvasRepository
- NodeRepository
- ConnectionRepository
- DecisionRepository
- TaskRepository
- ProposalRepository
- IntegrationRepository
- AIMemoryRepository

## Events

Important domain events:

- `project.created`
- `project.phase_changed`
- `discovery.completed`
- `canvas.node_created`
- `canvas.node_updated`
- `canvas.connection_created`
- `ai.analysis_completed`
- `decision.created`
- `decision.approved`
- `proposal.generated`
- `proposal.approved`
- `invoice.paid`
- `deployment.completed`

## Jobs And Queues

Use background jobs later for:

- AI analysis
- Embedding generation
- Integration sync
- Proposal export
- PDF generation
- Email notifications
- Webhook processing

## Permissions

Permission checks must happen server-side.

Rules:

- Client users can only access their assigned projects.
- Internal users can access workspace projects based on role.
- Internal-only notes must never leak to client view.
- Integration tokens must never be exposed to the browser.

## Caching

Cache only stable or expensive data:

- Project summaries
- AI generated summaries
- Integration event aggregates
- Health scores

Do not cache:

- Permissions
- Draft decisions
- Payment state without revalidation
- Sensitive tokens

