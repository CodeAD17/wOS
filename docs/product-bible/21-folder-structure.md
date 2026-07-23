# 21 Folder Structure

This is the target repo organization. Follow existing Next.js conventions where the actual project differs.

## Target Structure

```text
wOS/
  docs/
    product-bible/
    adr/
    rfc/
    api/
    database/
    ux/
    components/
  public/
    brand/
    icons/
  src/
    app/
      page.tsx
      layout.tsx
      globals.css
      projects/
      api/
    components/
      app-shell/
      canvas/
      ai/
      workspace/
      delivery/
      decisions/
      business/
      ui/
    lib/
      auth/
      db/
      ai/
      integrations/
      permissions/
      analytics/
    server/
      services/
      repositories/
      events/
      jobs/
    types/
    data/
```

## Component Rules

- Reusable UI goes in `src/components/ui`.
- Product-specific components go in domain folders.
- Canvas logic belongs in `src/components/canvas` or a dedicated domain module.
- AI logic belongs in `src/lib/ai` and server services, not inside UI components.

## Server Rules

- Keep secrets server-side.
- Keep provider clients inside `src/lib/integrations`.
- Keep domain logic inside services.
- Keep raw database access inside repositories.

## Docs Rules

- Product decisions go in `docs/adr`.
- Big proposals go in `docs/rfc`.
- API detail goes in `docs/api`.
- Schema detail goes in `docs/database`.
- UX detail goes in `docs/ux`.
- Component detail goes in `docs/components`.

