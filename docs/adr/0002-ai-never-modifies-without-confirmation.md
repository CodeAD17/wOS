# ADR 0002: AI Never Modifies Without Confirmation

## Status

Accepted

## Context

AI can improve wOS by detecting gaps, risks, and simplifications. But silent AI changes would reduce trust and create dangerous ambiguity.

## Decision

AI may recommend changes, but a human must confirm before wOS changes project state.

This applies to:

- Canvas nodes
- Connections
- Decisions
- Proposals
- Pricing
- Timelines
- Client-facing summaries

## Consequences

- AI recommendations need statuses.
- Accepted recommendations should create auditable events.
- Rejected recommendations should remain available for review.

