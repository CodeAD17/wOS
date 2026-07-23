# 13 Database

This is the target data model for wOS. The exact database technology can change, but the relationships should stay stable.

## Core Tables

### Workspace

Represents the WebOvens operating workspace.

Fields:

- `id`
- `name`
- `slug`
- `createdAt`
- `updatedAt`

Relationships:

- has many users
- has many clients
- has many projects

### User

Internal or client user.

Fields:

- `id`
- `workspaceId`
- `name`
- `email`
- `role`
- `avatarUrl`
- `createdAt`
- `updatedAt`

Roles:

- owner
- admin
- strategist
- engineer
- designer
- client

### Client

Client organization.

Fields:

- `id`
- `workspaceId`
- `name`
- `slug`
- `website`
- `industry`
- `primaryContactId`
- `createdAt`
- `updatedAt`

### Project

Commercial and delivery container.

Fields:

- `id`
- `workspaceId`
- `clientId`
- `name`
- `slug`
- `status`
- `phase`
- `healthScore`
- `scopeClarity`
- `architectureHealth`
- `timelineConfidence`
- `riskLevel`
- `targetLaunchDate`
- `createdAt`
- `updatedAt`

### Canvas

Visual scope map.

Fields:

- `id`
- `projectId`
- `name`
- `version`
- `isCurrent`
- `createdAt`
- `updatedAt`

### Node

Canvas requirement or architecture node.

Fields:

- `id`
- `projectId`
- `canvasId`
- `type`
- `title`
- `description`
- `positionX`
- `positionY`
- `width`
- `height`
- `complexity`
- `riskLevel`
- `status`
- `metadataJson`
- `createdAt`
- `updatedAt`

### Connection

Relationship between nodes.

Fields:

- `id`
- `projectId`
- `canvasId`
- `sourceNodeId`
- `targetNodeId`
- `type`
- `label`
- `metadataJson`
- `createdAt`
- `updatedAt`

### Requirement

Structured requirement from discovery or canvas.

Fields:

- `id`
- `projectId`
- `nodeId`
- `title`
- `description`
- `priority`
- `status`
- `source`
- `createdAt`
- `updatedAt`

### Decision

A project decision or approval.

Fields:

- `id`
- `projectId`
- `nodeId`
- `title`
- `context`
- `decision`
- `status`
- `ownerId`
- `approvedById`
- `approvedAt`
- `createdAt`
- `updatedAt`

### Comment

Threaded comments.

Fields:

- `id`
- `projectId`
- `authorId`
- `parentId`
- `targetType`
- `targetId`
- `body`
- `visibility`
- `createdAt`
- `updatedAt`

Visibility:

- internal
- client

### Task

Delivery task.

Fields:

- `id`
- `projectId`
- `nodeId`
- `title`
- `description`
- `status`
- `priority`
- `ownerId`
- `dueDate`
- `createdAt`
- `updatedAt`

### Timeline

Milestones and phases.

Fields:

- `id`
- `projectId`
- `name`
- `phase`
- `startDate`
- `endDate`
- `status`
- `confidence`
- `createdAt`
- `updatedAt`

### Meeting

Meeting notes and summaries.

Fields:

- `id`
- `projectId`
- `title`
- `summary`
- `transcript`
- `meetingDate`
- `createdById`
- `createdAt`
- `updatedAt`

### Proposal

Commercial proposal.

Fields:

- `id`
- `projectId`
- `version`
- `status`
- `summary`
- `investmentRange`
- `timelineEstimate`
- `assumptionsJson`
- `createdAt`
- `updatedAt`

### Invoice

Payment object or external invoice reference.

Fields:

- `id`
- `projectId`
- `proposalId`
- `provider`
- `providerInvoiceId`
- `amount`
- `currency`
- `status`
- `dueDate`
- `paidAt`
- `createdAt`
- `updatedAt`

### Deployment

Deployment state or external deployment reference.

Fields:

- `id`
- `projectId`
- `provider`
- `environment`
- `url`
- `status`
- `commitSha`
- `deployedAt`
- `createdAt`

### Integration

Connected external tool.

Fields:

- `id`
- `workspaceId`
- `projectId`
- `provider`
- `status`
- `configJson`
- `createdAt`
- `updatedAt`

### IntegrationEvent

Events synced from external tools.

Fields:

- `id`
- `integrationId`
- `projectId`
- `type`
- `externalId`
- `payloadJson`
- `createdAt`

### AIMemory

Project memory item.

Fields:

- `id`
- `projectId`
- `sourceType`
- `sourceId`
- `summary`
- `embeddingId`
- `importance`
- `visibility`
- `createdAt`
- `updatedAt`

### AIRecommendation

AI generated recommendation.

Fields:

- `id`
- `projectId`
- `type`
- `title`
- `summary`
- `reasoning`
- `confidence`
- `impact`
- `status`
- `metadataJson`
- `createdAt`
- `updatedAt`

## Relationship Rules

- Project owns most operational data.
- Canvas owns nodes and connections.
- Nodes can link to requirements, decisions, tasks, and recommendations.
- Decisions are permanent records, not casual comments.
- AI memory references original source records.
- Integrations must store external IDs separately from internal IDs.

