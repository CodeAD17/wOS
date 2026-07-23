# 06 Codex Working Rules

Use this file when asking Codex or another coding agent to build wOS.

## How To Prompt Codex

Do not ask Codex to "make a dashboard."

Ask Codex to build a specific part of the wOS operating system using the Product Bible.

Good prompt:

```text
Read docs/product-bible first.

Build Phase 1 Foundation from 05-build-phases.md.

Follow the design direction in 04-design-direction.md.

Do not overwrite existing unrelated files.

Use the existing project structure and framework conventions.

After implementation, run the available checks and tell me what changed.
```

## Source Of Truth

When product decisions are unclear, follow this order:

1. `01-project-vision.md`
2. `02-product-principles.md`
3. `03-feature-map.md`
4. `04-design-direction.md`
5. `05-build-phases.md`

## Implementation Rules

- Build real working screens, not landing pages.
- Keep the first viewport focused on the product experience.
- Prefer dense, useful UI over decorative layout.
- Use the existing codebase patterns.
- Keep changes scoped.
- Do not add unrelated refactors.
- Do not overwrite user work.
- Verify with lint, typecheck, or the closest available project command.

## Product Rules

- The canvas is central.
- The AI panel must be useful.
- Metrics should explain trust and engineering confidence.
- Client-facing copy should be clear, not hype-heavy.
- Internal complexity should be made visible without overwhelming the client.

## MVP Priority

Build in this order:

1. App shell
2. Workspace metrics
3. Discovery canvas
4. AI copilot panel
5. Client airlock
6. Delivery visibility
7. Integrations

## What To Avoid

- Generic SaaS homepage
- Marketing hero page as the main screen
- Decorative cards with no product function
- Too many gradients
- Fake metrics that do not teach the client anything
- A normal agency portal with only invoices and messages

