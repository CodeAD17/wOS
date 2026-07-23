# 17 Design System

The wOS design system should feel precise, calm, and engineered.

## Theme

Default theme: dark.

Light theme can come later.

## Color Tokens

### Background

- `bg-app`: near black
- `bg-surface`: dark graphite
- `bg-surface-raised`: slightly lighter graphite
- `bg-hover`: subtle gray

### Border

- `border-subtle`
- `border-strong`
- `border-active`

### Text

- `text-primary`
- `text-secondary`
- `text-muted`
- `text-disabled`

### Status

- `status-success`
- `status-warning`
- `status-risk`
- `status-info`
- `status-neutral`

### Brand

- `brand-flame`
- `brand-flame-soft`
- `brand-graphite`

## Spacing

Use a compact scale:

- 4px
- 8px
- 12px
- 16px
- 20px
- 24px
- 32px

## Radius

Use restrained radius:

- 4px for small controls
- 6px for inputs/cards
- 8px max for major panels

Avoid large pill-shaped cards unless the component is a badge.

## Typography

### UI Font

Use clean sans-serif.

### Technical Font

Use monospace for:

- IDs
- metrics
- logs
- code-like labels
- architecture metadata

## Icons

Use consistent line icons.

Icon-only controls must have tooltips.

## Elevation

Prefer border and contrast over heavy shadows.

Use shadows only for:

- command palette
- dialogs
- floating menus

## States

Every interactive element needs:

- default
- hover
- focus
- active
- disabled
- loading

## Accessibility

- Maintain contrast.
- Support keyboard navigation.
- Do not rely only on color for status.
- Focus rings must be visible.
- Hit targets should be usable on touch devices.

