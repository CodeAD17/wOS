# ADR 0003: Project Health Calculation

## Status

Proposed

## Context

wOS needs to show project health without pretending to know more than it does.

## Decision

Project health should be calculated from multiple signals:

- Scope clarity
- Architecture completeness
- Open risks
- Pending decisions
- Client readiness
- Delivery status
- Payment/contract readiness

## Consequences

- Health score must be explainable.
- Health should show category breakdowns.
- Low confidence should be visible.
- Health should not be a decorative metric.

