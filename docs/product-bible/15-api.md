# 15 API

This file defines the target API surface. Routes can be implemented as Next.js route handlers or server actions depending on the app architecture.

## Projects

### `POST /api/projects`

Create project.

### `GET /api/projects`

List projects.

### `GET /api/projects/:projectId`

Get project command center data.

### `PATCH /api/projects/:projectId`

Update project.

## Discovery

### `GET /api/projects/:projectId/discovery`

Get discovery state.

### `POST /api/projects/:projectId/discovery/answers`

Save discovery answer.

### `POST /api/projects/:projectId/discovery/analyze`

Analyze missing discovery information.

## Canvas

### `GET /api/projects/:projectId/canvas`

Get current canvas with nodes and connections.

### `POST /api/projects/:projectId/canvas/nodes`

Create node.

### `PATCH /api/projects/:projectId/canvas/nodes/:nodeId`

Update node.

### `DELETE /api/projects/:projectId/canvas/nodes/:nodeId`

Delete node after confirmation.

### `POST /api/projects/:projectId/canvas/connections`

Create connection.

### `PATCH /api/projects/:projectId/canvas/connections/:connectionId`

Update connection.

### `DELETE /api/projects/:projectId/canvas/connections/:connectionId`

Delete connection.

### `POST /api/projects/:projectId/canvas/export`

Export scope map.

## AI

### `POST /api/projects/:projectId/ai/analyze`

Run project/canvas analysis.

### `POST /api/projects/:projectId/ai/recommendations`

Create recommendations.

### `GET /api/projects/:projectId/ai/recommendations`

List recommendations.

### `PATCH /api/projects/:projectId/ai/recommendations/:recommendationId`

Accept, reject, or archive recommendation.

### `POST /api/projects/:projectId/ai/proposal`

Generate proposal draft.

### `POST /api/projects/:projectId/ai/summarize`

Summarize project memory.

## Decisions

### `GET /api/projects/:projectId/decisions`

List decisions.

### `POST /api/projects/:projectId/decisions`

Create decision.

### `PATCH /api/projects/:projectId/decisions/:decisionId`

Update decision.

### `POST /api/projects/:projectId/decisions/:decisionId/approve`

Approve decision.

### `POST /api/projects/:projectId/decisions/:decisionId/reject`

Reject decision.

## Delivery

### `GET /api/projects/:projectId/delivery`

Get delivery state.

### `GET /api/projects/:projectId/tasks`

List tasks.

### `POST /api/projects/:projectId/tasks`

Create task.

### `PATCH /api/projects/:projectId/tasks/:taskId`

Update task.

## Business

### `GET /api/projects/:projectId/proposals`

List proposals.

### `POST /api/projects/:projectId/proposals`

Create proposal.

### `PATCH /api/projects/:projectId/proposals/:proposalId`

Update proposal.

### `POST /api/projects/:projectId/proposals/:proposalId/approve`

Approve proposal.

### `GET /api/projects/:projectId/invoices`

List invoices.

## Integrations

### `GET /api/integrations`

List integrations.

### `POST /api/integrations/:provider/connect`

Connect provider.

### `POST /api/integrations/:provider/webhook`

Receive provider webhook.

### `POST /api/projects/:projectId/integrations/:provider/sync`

Sync project provider data.

## API Rules

- Validate all inputs.
- Authorize every request.
- Return typed errors.
- Never expose secrets.
- Prefer idempotent webhook processing.
- Log domain events for important state changes.

