# 18 Motion

Motion in wOS should make the interface feel fast and alive, not decorative.

## Motion Principles

- Fast
- Subtle
- Purposeful
- Never blocking
- Never childish

## Timing

Recommended durations:

- Hover: 100ms
- Panel open/close: 160ms
- Modal: 180ms
- Canvas node movement: immediate
- Toast: 200ms

## Easing

Use ease-out for entering elements.

Use ease-in for exiting elements.

Avoid bouncy easing.

## Sidebar

- Collapse/expand should be smooth.
- Labels fade, icons remain stable.
- Layout should not jump.

## Right Panel

- Panel mode changes should crossfade quickly.
- Width should remain stable.
- Selected node details should slide/fade into place.

## Canvas

- Dragging nodes should be direct.
- Selection should show immediate border/highlight.
- Connection creation should preview line while dragging.
- Zoom should feel smooth but not slow.

## AI Recommendations

- New recommendations may fade in.
- Accepted recommendations should show a short confirmation state.
- Rejected recommendations should collapse or move to archived state.

## Loading

Use skeleton states for:

- project dashboard
- metrics
- panels
- activity feed

Use progress indicators for:

- AI analysis
- export
- integration sync

## Avoid

- Decorative background animation
- Floating orbs
- Excessive glow
- Slow page transitions
- Motion that hides information

