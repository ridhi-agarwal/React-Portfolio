# Design system

Values live in `tokens/*.json`. This file records the decisions behind them. Browse them at `/dev/tokens` while the dev server runs.

## Tokens

- Three tiers. `primitives.json` is Base, shared by every product. `semantic.*.json` gives primitives a role in each mode. `components.json` points only at roles.
- `npm run tokens:build` writes `src/styles/tokens.css` and `src/lib/tokens.ts`. It runs before dev and build. Never edit those two files.
- Components use semantic or component tokens only: `bg-canvas`, `text-secondary`, `border-strong`, or the classes in `src/styles/components.css` (`btn`, `card`, `chip`, `toggle`, `callout`, `metric`, `label`, `link`, `highlight`, `prose`, `strip`). `npm run lint` rejects raw colours and `--base-*`.
- Tailwind's own colours, text sizes, radii and shadows are switched off. Breakpoints are 360, 768, 1024, 1280 and 1440, so `sm:` means 360px.
- `semantic.explore.json` lists every colour, plus only the other roles that differ from Editorial.

## Modes

- The feel is calm: soft contrast, muted colour, generous space, short and gentle motion. Never pure black or white for text or page backgrounds.
- `data-mode` on `<html>` is `editorial` (light, default) or `explore` (dark). `data-motion` is `full` or `reduced`.
- `useTheme()` returns `{ mode, setMode, motion, setMotion, isExplore, reducedMotion, skim, setSkim }`.
- The visitor's own "Reduce motion" switch, shown in Explore, wins over the system setting. Never read `prefers-reduced-motion` directly in a component.
- `public/mode-init.js` applies saved choices before first paint. It is a file because the security policy blocks inline scripts. A link can open a mode with `/?mode=explore`.
- Pass `setMode` the pressed button as its second argument, so the circular reveal grows from it.

## Colour

- Editorial: lime is never a text colour. Use `accent-fill` as a highlighter behind key words and numbers, and olive (`accent`) for links and text accents.
- Explore: lime for headings, buttons and small accents, not long text.
- `text-tertiary` passes on canvas and surface but not on `bg-soft`. `border-subtle` is decoration, so controls use `border-strong`.

## Type

- Editorial is all Inter. Explore uses Bricolage Grotesque for headings and IBM Plex Mono, uppercase, for labels.
- Fonts are self-hosted through Fontsource. `index.html` preloads Inter always, and the other two only in Explore.

## Content

- Every word lives in `/content`, shared by both modes. `content/schema.ts` describes the shapes. The build stops if a file is missing something.
- To add a case study or experiment, copy a file in `content/work` or `content/playground` and rename it. The file name is the address, and must match `slug`.
- Missing facts go in [square brackets] and show with a dashed underline. Never invent numbers. Experiments with a bracketed title or line stay out of search engines.
- Components read content through `src/lib/content.js`. Titles and sharing details come from `src/lib/meta.js`.

## Shell

- `src/App.jsx` is the frame: skip link, `SiteHeader`, main, `SiteFooter`. Pages use `PageContainer` for width and padding (1200px, 24px or 32px).
- Header order: name, links, Reduce motion (Explore), mode switch. Below 768px the links and Reduce motion move into a full-screen sheet.
- Page changes: 150ms fade in Editorial, accent wipe in Explore, instant with reduced motion. A second click jumps to the end. All of it is in `src/routing/`.
- Explore-only code (animation libraries, loader, illustrations) goes in `src/explore/` and is reached through `useExplore()` or `useEffects()`. The build stops if it reaches the main bundle.

## Site-wide details
- 404 (`NotFoundPage`) covers every address that doesn't exist, including unknown projects and experiments. Editorial says it plainly. Explore has the shuttlecock, which bounces once.
- Switching mode keeps the visitor's place (`theme/keepPlace.js`). Sections that match in both modes share a `data-section` name, so give every new section one.
- The mode switch is a circle growing from the button, and instant with reduced motion.
- Résumé links use `ResumeLink`, so they are counted. Events are listed in `lib/track.js`. Nothing is sent until a provider is added there.
- Headings, paragraphs and list text break a very long word rather than widen the page. A grid with a slider inside needs `grid-cols-1`, because Firefox gives sliders a wide minimum.
- Things that reveal on scroll count everything above the screen as seen, so a jump down the page leaves nothing hidden.
- The first big picture on Editorial Home and About is requested in the HTML. Its `sizes` live in `lib/imageSizes.js`.
- The header shows the RA mark (`Logo`, accent colour) beside the name. The name stays: the mark alone doesn't say who it is.
- Icons come from the RA logo mark in `src/assets/logo.svg`, lime on charcoal, and swap colours in a dark browser. Run `npm run icons:build` after changing either.

## Home

- One page, two versions of the same content. `HomePage.jsx` picks `components/home/EditorialHome.jsx` or `explore/home/ExploreHome.jsx`.
- Editorial is for scanning in 30 seconds: one stacked card per project, with its first outcome highlighted. The only motion is the card hover. The highlighter also marks `site.highlight` in the headline, and nothing else.
- No cooking theme anywhere: the user asked for it to go. Explore's work section is "Selected work", with "For:" and who the product is for.
- The first screen in both modes says who, what (product designer) and links to the work and to contact. Contact jumps to the footer.
- Explore order: loader, hero, selected work. "Off the clock" (the hobby cards) is hidden by `SHOW_HOBBIES` in `explore/home/ExploreHome.jsx`; the hobbies still show on About. The hero's figure and floating objects are hidden by `SHOW_DRAWING` in `explore/home/Hero.jsx`.
- The loader (`explore/Loader.jsx`) plays once per browser session, on whichever page someone first enters Explore. `useEffects()` stays null until it leaves, so nothing animates behind it.

## About

- Same split as Home: `components/about/EditorialAbout.jsx` and `explore/about/ExploreAbout.jsx`. The footer is the contact block for both, so don't add a second one.
- Editorial lines every section up on one grid, with headings on the left. Experience is newest first.
- Explore: a waving "me", three tools that draw themselves, station cards, then the journey, oldest first, so the line ends at today.
- `.tag` is a chip for reading. `.chip` is a chip to press. `StationCard` is shared with Home.

## Case studies

- `src/components/work/CaseStudy.jsx` lays every one out.
- Plain headings, never cooking terms: Research, Problem, Design, Testing, Result, then Decisions, Impact and What I learned. Step summaries don't repeat the step's name.
- Each decision shows three `callout` boxes: what I chose, the trade-off, and what else was considered.
- Before and after of the same screen is one slider (`BeforeAfter`), not two stacked pictures. In content, `media` takes `{ before, after }`. Both pictures need the same shape.
- A step's `detail` mixes paragraphs and `{ title, text }` points, each with its own small heading. Keep a point to one to three sentences.
- `opening` (optional) is the real quote that started the project, shown as "How it started" after the short version. Leave it out when there is no real quote.
- No pinned story and no progress rail in case studies: decided, so don't suggest them again.
- Skim sits beside the Process heading in Editorial. It closes each step down to its title and summary, using the `collapsible` class.
- Radii: `panel` for the hero and next card, `card` for steps and panels, `media` for images. `strip` is only for "The short version".

## Motion

- Automatic motion runs only in Explore. Get the animations with `useEffects()`, which is null whenever motion should be off. It turns off for reduced motion and for printing. Durations and curves come from `src/lib/tokens.ts`. Editorial gets nothing beyond 150ms opacity fades.
- Exceptions the user asked for by name: Skim's height animation in Editorial, and the circular reveal between modes.
- `motion` runs the effects shared by every Explore page. GSAP with ScrollTrigger runs scroll effects on the Explore Home and About pages (`explore/scrollMotion.js`, through `useScrollMotion()`), and loads by itself. Drawn outlines are the one exception to transform and opacity only. Idle loops are plain CSS under `[data-motion="full"]`.
- Every illustration goes through `explore/Illustration.jsx`, which reads `src/assets/svg/<name>.svg`. A name without a file shows a soft box with the name. The list of names, where they appear and the groups they need is `content/illustrations.md`: update it with every new one.
- An animation inside a drawing targets a group by `data-part`, which is the id in the SVG file.
- For CSS motion in either mode, use the `motion-full:` variant.
- Animate only transform and opacity, once per page view. Render the finished state, and let an effect move the element just before it animates. Never start hidden in CSS.

## Playground

- Hidden for now by `SHOW_PLAYGROUND` in `src/lib/content.js`: its addresses show the 404 page, and nothing links to it. Hobby cards are plain cards while it's hidden. It still says "Test Kitchen" inside, so rename it before bringing it back.

- Live experiments are components in `src/experiments/`, loaded only when opened.
- `/playground/<slug>` opens as a full-screen modal over the grid in Explore, and as its own page in Editorial.
- Cards tilt with `useTilt()` and links pull with `useMagnetic()`, both from `src/motion/useFollow.js`.
- Motion someone starts themselves inside an experiment (pressing Play) may run in both modes. Check `useMotionAllowed()`, and show a still version when it is false.
- Anything that can be dragged also has buttons that do the same thing.

## Images and fonts

- Import images with `?wide` or `?phone` (sizes in `vite.config.js`) and show them with `src/components/Picture.jsx`. That makes small WebP versions and lazy-loads them. Only the first image on a page is `eager`.
- If a font changes, change its preload in `index.html` too, or the page is laid out again when it arrives.
- Motion that repeats for more than 5 seconds needs a pause button.
