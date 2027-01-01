# Design skills

Design skills overlap, so this project keeps a small set. Each has one job:

| When | Skill | Job |
| --- | --- | --- |
| Designing or restyling UI | `frontend-design` | Taste: visual direction, fonts, color, layout, copy |
| Extending existing UI | `interface-design` | Consistency: tokens, spacing, states, reuse. Record decisions in `.interface-design/system.md` and read that file first if it exists |
| Before shipping UI changes | `web-design-guidelines` | Check: accessibility, focus, motion, performance |
| Planning pages or case studies | `interactive-portfolio` | Checklist: what a portfolio must say and link to. Not for style, and never invent numbers to show impact |

- When they disagree on style (fonts, color, label or heading case), `frontend-design` wins, except where `.interface-design/system.md` already records a decision.
- `interface-design` is written for product UI, not marketing pages. Use it here for consistency only, not for visual direction.
- Accessibility findings from `web-design-guidelines` always get fixed.

## Adding more

Do not add these unless the condition is met, and ask first:

- `shadcn` (shadcn-ui/ui): only if the project adopts shadcn/ui.
- Emil Kowalski's skills (emilkowalski/skills): only if the UI feels stiff and needs motion work.
- A main style engine: UI UX Pro Max or Taste Skill (`design-taste-frontend`), never both. While one is in use, it replaces `frontend-design` as the style lead.
