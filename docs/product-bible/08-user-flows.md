# 08 User Flows

This file defines the main flows wOS must support.

## Flow 1: Client Enters wOS

1. Client receives a magic link.
2. Client lands in project workspace.
3. wOS shows project health, current phase, and next action.
4. Client sees the discovery/canvas progress.
5. Client understands what WebOvens needs from them.

Success condition: client feels the process is controlled and professional.

## Flow 2: Discovery Intake

1. Client opens Discovery.
2. wOS asks structured questions.
3. Client defines business goal, users, features, timeline, and constraints.
4. AI identifies missing information.
5. Client answers follow-up questions.
6. wOS produces a discovery summary.

Success condition: WebOvens receives enough context to build an initial scope.

## Flow 3: Build Scope On Canvas

1. User opens Canvas.
2. User adds requirement nodes.
3. User connects nodes to show dependencies.
4. wOS calculates complexity, missing dependencies, and risk.
5. AI Copilot gives suggestions.
6. User confirms or rejects suggestions.

Success condition: canvas becomes the source of truth for scope.

## Flow 4: AI Architecture Review

1. User opens AI Copilot or right panel.
2. AI reads project, discovery, canvas, decisions, and memory.
3. AI returns risks, missing requirements, simplifications, and phase suggestions.
4. User converts useful suggestions into decisions, tasks, or proposal notes.

Success condition: AI improves scope quality without silently changing project state.

## Flow 5: Proposal Generation

1. Internal team confirms canvas scope.
2. AI generates proposal outline.
3. wOS maps nodes to project phases.
4. wOS maps complexity to investment range.
5. Internal team edits proposal.
6. Client receives proposal summary.

Success condition: proposal feels justified by visible architecture and scope.

## Flow 6: Client Airlock

1. Client accepts proposal or moves to onboarding.
2. Client enters Airlock.
3. wOS shows required assets, accesses, contracts, and payment state.
4. Client completes checklist.
5. wOS marks kickoff readiness.

Success condition: project starts with fewer missing assets and fewer repeated calls.

## Flow 7: Delivery Visibility

1. Client opens Delivery.
2. Client sees current sprint, shipped work, blockers, deployments, QA, and next milestone.
3. Client can answer pending decisions.
4. WebOvens can post structured updates.

Success condition: client does not need to ask "what is happening?"

## Flow 8: Decision Approval

1. WebOvens creates a decision record.
2. Decision is linked to canvas node, task, or proposal section.
3. Client reviews context.
4. Client approves, rejects, or asks a question.
5. Decision becomes part of project memory.

Success condition: major assumptions are not lost in chat messages.

## Flow 9: Scope Change

1. Client requests new feature or change.
2. WebOvens adds or modifies canvas node.
3. wOS calculates impact on complexity, timeline, cost, and risk.
4. Client sees impact before approval.
5. Approved change updates proposal/delivery state.

Success condition: scope changes feel structured, not emotional.

