# 11 Discovery Engine

The Discovery Engine turns vague ideas into structured software scope.

## Core Concept

Discovery data feeds the Canvas.

Canvas data feeds AI analysis.

AI analysis feeds proposal, delivery, and decision records.

## Discovery Question Groups

### Business

- What is the business goal?
- What problem does the product solve?
- Who is the buyer?
- Who is the end user?
- What outcome defines success?

### Product

- What are the main user actions?
- What features are required for launch?
- What can wait until later?
- What existing systems must be replaced?
- What existing systems must be integrated?

### Technical

- Is there an existing codebase?
- Is there existing hosting?
- Are there existing APIs?
- Are there compliance requirements?
- Are there expected traffic levels?

### Commercial

- Desired launch date
- Budget range
- Decision makers
- Approval process
- Payment preferences

## Canvas Node Schema

Every node should include:

- `id`
- `projectId`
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
- `owner`
- `requiredInputs`
- `missingInputs`
- `dependencies`
- `metadata`
- `createdAt`
- `updatedAt`

## Node Types

### Authentication

Used for login, signup, password reset, magic links, social login, roles, and sessions.

### Database

Used for primary storage, schema planning, relationships, backups, and data lifecycle.

### Payments

Used for checkout, subscriptions, invoices, webhooks, refunds, and billing portal.

### Admin Dashboard

Used for internal management views, users, content, operations, and reporting.

### User Dashboard

Used for customer-facing logged-in product experiences.

### API

Used for internal APIs, public APIs, webhooks, rate limits, and third-party access.

### AI Feature

Used for LLM workflows, embeddings, memory, generated content, agents, and review tools.

### Notifications

Used for email, SMS, push, in-app notifications, and transactional messaging.

### Analytics

Used for product analytics, tracking events, dashboards, and attribution.

### File Storage

Used for uploads, documents, images, assets, permissions, and retention.

### Search

Used for keyword search, semantic search, filters, indexing, and ranking.

### Integration

Used for third-party services such as Stripe, GitHub, Slack, Google, Notion, and Linear.

### Deployment

Used for hosting, environments, CI/CD, domains, previews, monitoring, and rollback.

### Security

Used for permissions, audit logs, encryption, compliance, data access, and abuse prevention.

### QA

Used for test plans, acceptance criteria, regression checks, and release readiness.

## Connection Schema

Every connection should include:

- `id`
- `projectId`
- `canvasId`
- `sourceNodeId`
- `targetNodeId`
- `type`
- `label`
- `riskLevel`
- `metadata`
- `createdAt`
- `updatedAt`

## Connection Types

- Depends on
- Sends data to
- Receives data from
- Authenticates
- Triggers
- Stores in
- Deploys to
- Notifies
- Generates
- Approves

## Canvas Behavior

### Drag

- Nodes can be dragged.
- Movement updates position.
- Drag should not resize layout outside canvas.
- Dragging should feel immediate.

### Zoom

- Support zoom in and zoom out.
- Keep text readable at normal zoom.
- Use minimap later if canvas grows.

### Pan

- Background drag pans canvas.
- Node drag moves node.
- Right-click or context menu can show node actions later.

### Selection

- Single click selects node.
- Shift click supports multi-select later.
- Selection opens right panel.
- Escape clears selection.

### Shortcuts

- `A`: add node
- `Delete`: delete selected node after confirmation
- `Cmd+K`: command palette
- `Cmd+S`: save
- `Space + drag`: pan

## AI Interactions

AI can:

- Suggest nodes
- Suggest connections
- Detect missing dependencies
- Explain complexity
- Identify risk
- Suggest phases
- Draft proposal notes

AI cannot:

- Modify the canvas without user confirmation
- Delete nodes without confirmation
- Approve decisions automatically
- Hide risk to make the project look easier

## Export

Canvas should eventually export:

- Scope summary
- Architecture diagram
- Proposal outline
- Risk register
- Technical requirements
- Client-facing PDF

