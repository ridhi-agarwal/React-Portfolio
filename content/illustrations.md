# Illustrations

Every illustration appears in Explore only, through one component: `src/explore/Illustration.jsx`.

To replace one, save your SVG over the file with the same name in `src/assets/svg/`. No code changes. The files there now are simple stand-ins. If a file is missing, the page shows a soft rounded box with the illustration's name.

## Preparing an SVG

- Keep the `viewBox`, and remove `width` and `height`. Match the shape in the tables, or the drawing will sit inside empty space.
- Colour with these, so drawings follow the design tokens: `var(--ill-paper)`, `var(--ill-ink)`, `var(--ill-accent)`, `var(--ill-accent2)`, `var(--ill-muted)`.
- Set colours on the shapes (`fill="…"`), not in a `<style>` block. A `<style>` block would affect the whole page.
- Name a group by its layer name in Figma, and tick "Include id attribute" when you export. Only the groups listed below are needed.
- Text inside a drawing is not read out by screen readers.
- All the files load together with Explore, so keep each one small. Under 10 KB is a good aim.

## You

| Name | Where | Shape | Groups |
| --- | --- | --- | --- |
| `me-idle` | Home, top of the page. About, top of the page | 140 × 156 | `hand`: the raised hand and forearm. It waves once on About, turning around the bottom left corner of the group, so put the elbow there |
| `me-dancing` | The 5-6-7-8 loader | Square area | None. The whole drawing moves |

## Things you do

These float around you at the top of Home. The whole drawing moves, so none need groups.

| Name | Shape |
| --- | --- |
| `pan` | Square |
| `racket` | Square |
| `sneakers` | Square |
| `compass` | Square |

## Ingredients

These are scattered around a project card on Home when it is pointed at or focused. The whole drawing moves, so none need groups.

| Name | Shape | Project cards |
| --- | --- | --- |
| `lemon` (you) | Square | All three |
| `onion` | Square | OmniChan |
| `chilli` | Square | OmniChan |
| `ginger` | Square | EasyLedger |
| `tomato` | Square | All three |
| `coriander` | Square | EasyLedger, Urban Company |
| `garlic` | Square | Urban Company |
| `potato` | Square | None yet. It is a spare for a future project |

Each project's team picks its own ingredients in `content/work/`. To add a new one, add its name to `INGREDIENTS` in `content/schema.ts` and save its drawing under the same name.

## Tools

"What I bring to the table" on About. Each one draws itself as it scrolls in.

| Name | Shape | Groups |
| --- | --- | --- |
| `pencil` | Square | `outline`: every line that should draw itself. Use strokes, because fills can't be drawn |
| `clipboard` | Square | `outline`, as above |
| `wrench` | Square | `outline`, as above |

## Stations

On the station cards on About. No groups.

| Name | Shape |
| --- | --- |
| `station-studio` | Square |
| `station-kitchen` | Square |
| `station-court` | Square |
| `station-floor` | Square |
| `station-trail` | Square |
| `station-lab` | Square |

The small station icons in the playground's filters and labels are interface icons, and live in `src/components/playground/StationIcon.jsx`.

## Everywhere else

| Name | Where | Shape | Groups |
| --- | --- | --- | --- |
| `paper-plane` | Footer, every page | 160 × 120 | None |
| `shuttlecock-out` | 404 page | 320 × 180 | `shuttle`: the shuttlecock, without the court line. It bounces once |
