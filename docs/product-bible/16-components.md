# 16 Components

This file defines the component library wOS needs.

## App Shell

### Sidebar

Props:

- `items`
- `activeItem`
- `collapsed`
- `projectId`

States:

- expanded
- collapsed
- active
- hover

### TopMetricsBar

Props:

- `scopeClarity`
- `architectureHealth`
- `riskLevel`
- `timelineConfidence`
- `deliveryReadiness`
- `pendingDecisions`

### RightIntelligencePanel

Modes:

- ai
- node
- health
- risks
- activity
- decisions

## Workspace Components

### MetricCard

Variants:

- neutral
- success
- warning
- risk
- info

### HealthBadge

Variants:

- healthy
- watch
- risk
- blocked

### ActivityFeed

Shows project events.

### NextActionList

Shows client or internal next actions.

## Canvas Components

### Canvas

Responsibilities:

- render nodes
- render connections
- handle pan
- handle zoom
- handle selection

### CanvasNode

Props:

- `id`
- `type`
- `title`
- `status`
- `complexity`
- `riskLevel`
- `selected`

States:

- default
- hover
- selected
- warning
- blocked

### ConnectionLine

Props:

- `source`
- `target`
- `type`
- `label`
- `riskLevel`

### NodeInspector

Right panel view for selected node.

### AddNodeMenu

Allows selecting node type.

## AI Components

### AIPanel

Shows prompt input and recommendations.

### RecommendationCard

Props:

- `type`
- `title`
- `summary`
- `impact`
- `confidence`
- `status`

Actions:

- accept
- reject
- convert to decision
- convert to task

### RiskCard

Shows detected technical or delivery risk.

## Decision Components

### DecisionCard

States:

- draft
- waiting
- approved
- rejected

### ApprovalButtonGroup

Actions:

- approve
- reject
- ask question

## Delivery Components

### Timeline

Shows phases and milestones.

### SprintStatus

Shows current sprint state.

### DeploymentStatus

Shows environment and deployment result.

### BlockerList

Shows internal and client blockers.

## Business Components

### ProposalSummary

Shows scope, timeline, investment, assumptions.

### PaymentStatus

Shows invoice/payment state.

### ScopeImpactCard

Shows cost/timeline/risk impact of scope changes.

## Utility Components

- Button
- IconButton
- Tooltip
- Tabs
- Dialog
- Drawer
- Badge
- Select
- Textarea
- Input
- CommandPalette
- EmptyState
- LoadingState
- ErrorState

