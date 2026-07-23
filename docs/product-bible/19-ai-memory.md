# 19 AI Memory

AI memory is what makes wOS feel like a project operating system instead of a chatbot.

## Purpose

AI memory allows wOS to remember:

- Project goals
- Requirements
- Meetings
- Decisions
- Architecture
- Scope changes
- Client preferences
- Delivery events
- Proposal assumptions

## Memory Types

### Project Memory

Long-lived facts about the project.

Examples:

- Target users
- Main business goal
- Chosen tech stack
- Confirmed launch scope

### Decision Memory

Approved or rejected decisions.

Examples:

- "Payments will use Stripe."
- "AI search is v2, not launch scope."

### Meeting Memory

Summaries from calls.

Examples:

- Client concerns
- New requirements
- Clarifications
- Action items

### Architecture Memory

Technical state of the project.

Examples:

- System dependencies
- Data flows
- Security constraints
- Integration choices

### Delivery Memory

Execution history.

Examples:

- Blockers
- Shipped milestones
- QA findings
- Deployment events

## Memory Rules

- Store source reference for every memory.
- Separate client-visible and internal memory.
- Allow memory to be corrected.
- Never treat unconfirmed AI output as fact.
- Decisions override casual comments.
- Latest approved decision overrides older assumptions.

## Memory Importance

Importance levels:

- low
- medium
- high
- critical

Critical memory includes:

- Approved scope
- Contract assumptions
- Payment terms
- Security constraints
- Launch date
- Client approvals

## AI Context Building

When AI runs analysis, include:

1. Project summary
2. Current canvas
3. High-importance memory
4. Recent activity
5. Open decisions
6. Relevant comments
7. User question

## Safety Rule

AI memory helps reasoning. It does not give AI permission to silently change product state.

