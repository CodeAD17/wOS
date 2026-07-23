# 12 AI Copilot

The AI Copilot is the brain of wOS.

It should behave like a senior product architect, not a generic chatbot.

## Core Jobs

- Analyze project scope
- Detect missing requirements
- Detect technical risk
- Explain complexity to clients
- Suggest architecture improvements
- Generate proposal drafts
- Suggest delivery phases
- Summarize meetings and decisions
- Maintain project memory

## AI Modes

### Architecture Review

Reads canvas, nodes, connections, discovery, and decisions.

Outputs:

- Missing system pieces
- Risky dependencies
- Architecture improvements
- Security concerns
- Scaling concerns

### Scope Review

Outputs:

- Ambiguous requirements
- Scope gaps
- Duplicated features
- MVP vs later features
- Timeline impact

### Proposal Assistant

Outputs:

- Project summary
- Scope explanation
- Phase breakdown
- Investment justification
- Risks and assumptions
- Client-friendly language

### Simplification Assistant

Outputs:

- What can be removed
- What can be delayed
- What can be simplified
- Lower-cost implementation path

### Delivery Assistant

Outputs:

- Sprint summary
- Blocker summary
- Client update
- Decision reminders
- QA readiness notes

## Recommendation Schema

Every AI recommendation should include:

- `id`
- `projectId`
- `source`
- `type`
- `title`
- `summary`
- `reasoning`
- `impact`
- `confidence`
- `linkedNodeIds`
- `linkedDecisionIds`
- `status`
- `createdAt`

## Recommendation Types

- Missing requirement
- Technical risk
- Security risk
- Cost impact
- Timeline impact
- Simplification
- Architecture improvement
- Proposal note
- Decision needed
- Client blocker

## Prompt Principles

The AI should:

- Be direct
- Explain why something matters
- Separate facts from assumptions
- Use client-friendly language when client-facing
- Use technical language when internal
- Prefer useful structure over long prose

The AI should not:

- Invent confirmed facts
- Pretend certainty when uncertain
- Change project state without confirmation
- Hide cost or complexity
- Generate vague agency language

## Memory Inputs

The AI should read:

- Project profile
- Discovery answers
- Canvas nodes
- Connections
- Decisions
- Meeting notes
- Comments
- Proposal versions
- Delivery state
- Integration events

## Confirmation Rule

AI may suggest actions, but a human must confirm before wOS changes:

- Scope
- Proposal
- Price
- Timeline
- Client-facing decision
- Canvas structure
- Delivery commitment

