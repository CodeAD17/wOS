# 20 Integrations

Integrations make wOS operational, but they should come after the core product experience.

## Integration Principles

- Integrations support trust.
- Integrations should not define the product.
- External events must be normalized.
- Secrets must never reach the browser.
- Sync state must be visible.

## GitHub

Purpose:

- commits
- pull requests
- branches
- code review status

Useful events:

- commit pushed
- PR opened
- PR merged
- check failed
- check passed

## Linear

Purpose:

- tasks
- sprint status
- blockers
- milestones

Useful events:

- issue created
- issue updated
- issue completed
- blocker added

## Vercel

Purpose:

- deployments
- preview URLs
- build status
- production status

Useful events:

- deployment started
- deployment succeeded
- deployment failed
- domain updated

## Stripe

Purpose:

- payment status
- invoice status
- subscription or retainer state

Useful events:

- invoice created
- invoice paid
- payment failed
- subscription updated

## Slack

Purpose:

- internal notifications
- client update routing later

Useful events:

- blocker created
- decision approved
- AI analysis completed

## Notion

Purpose:

- docs sync
- meeting notes
- internal knowledge

## Google

Purpose:

- Drive assets
- Calendar meetings
- Docs references

## n8n or Make

Purpose:

- no-code automation layer
- notifications
- document routing
- client onboarding sequences

## Integration Statuses

- not_connected
- connected
- needs_attention
- syncing
- failed

