# 09 Navigation

Navigation should make wOS feel like an operating system, not a website.

## Global Sidebar

Primary sidebar items:

- Workspace
- Projects
- Discovery
- Canvas
- AI Copilot
- Delivery
- Decisions
- Business
- Airlock
- Automations
- Integrations
- Settings

## Sidebar Behavior

- Icons plus labels on desktop.
- Icons only in collapsed mode.
- Active route must be obvious.
- Project-specific routes should show project context.
- Navigation must not hide the canvas.

## Top Bar

The top bar shows current project intelligence.

Recommended items:

- Project name
- Current phase
- Scope clarity
- Architecture health
- Risk level
- Timeline confidence
- Pending decisions
- Command palette trigger

## Right Panel Navigation

Right panel can switch modes:

- AI Insights
- Node Details
- Project Health
- Risks
- Activity
- Decisions

Panel mode should follow context automatically.

Examples:

- Selecting a node opens Node Details.
- Opening Delivery defaults to Project Health.
- Asking AI opens AI Insights.

## Command Palette

Keyboard shortcut: `Cmd+K` on macOS, `Ctrl+K` elsewhere.

Actions:

- Search project
- Add node
- Ask AI
- Create decision
- Create task
- Generate proposal draft
- Open route
- Export scope
- Invite client

## Breadcrumbs

Use breadcrumbs only when nested context matters.

Example:

`Workspace / Acme Project / Canvas / Payments Node`

## Empty State Navigation

Empty states must offer useful actions:

- Create project
- Add first node
- Start discovery
- Invite client
- Ask AI to suggest structure

