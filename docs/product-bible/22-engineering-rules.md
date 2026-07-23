# 22 Engineering Rules

These rules keep wOS maintainable as it grows.

## General

- Everything important must be typed.
- Avoid `any`.
- Keep state close to where it is used.
- Do not duplicate server state in multiple client stores.
- Prefer clear domain names over generic names.
- Keep components small enough to understand.

## Next.js

- Follow the installed Next.js version and docs in `node_modules/next/dist/docs/`.
- Use Server Components by default.
- Use Client Components only for interactivity.
- Keep API secrets server-side.
- Prefer server actions or route handlers based on the local pattern.

## Data

- Validate input at boundaries.
- Never trust client-provided IDs without permission checks.
- Normalize external integration data.
- Store raw integration payloads for audit when useful.

## UI

- No fake landing page as the main app.
- The first screen should be the product experience.
- Maintain stable layout dimensions.
- Avoid nested cards.
- Avoid decorative gradients and background effects.
- Make loading and empty states useful.

## AI

- AI suggestions require confirmation before state changes.
- AI output must distinguish facts from assumptions.
- Keep prompt construction server-side.
- Log AI recommendation source context.
- Do not expose private internal memory to clients.

## State Management

- Use URL state for route-level state.
- Use component state for temporary UI state.
- Use server state tooling when data is remote and async.
- Keep canvas state structured and serializable.

## Testing

Add tests when touching:

- permissions
- pricing/proposal logic
- AI state changes
- canvas data transformations
- integration webhooks

## Performance

- Canvas should remain responsive.
- Avoid unnecessary rerenders of all nodes.
- Virtualize long lists later.
- Defer expensive AI work to background jobs later.

