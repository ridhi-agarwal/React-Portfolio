import overviewAfter from '../../src/assets/work/omnichan/search-overview-after.webp?wide'
import overviewBefore from '../../src/assets/work/omnichan/search-overview-before.webp?wide'
import auditBefore from '../../src/assets/work/omnichan/search-audit-before.webp?wide'
import auditAfter from '../../src/assets/work/omnichan/search-audit-after.webp?wide'
import composerBefore from '../../src/assets/work/omnichan/email-composer-before.webp?wide'
import composerAfter from '../../src/assets/work/omnichan/email-composer-after.webp?wide'
import builderBefore from '../../src/assets/work/omnichan/ads-builder-meta-before.webp?wide'
import builderAfter from '../../src/assets/work/omnichan/ads-builder-meta-after.webp?wide'
import type { CaseStudy } from '../schema'

const overview = { src: overviewAfter, alt: 'OmniChan’s Search Visibility page, covering Google and AI search' }

export default {
  slug: 'omnichan',
  order: 1,
  title: 'OmniChan',
  oneLiner: 'A marketing tool had grown until you had to know how it was built to find anything. I redesigned search, email and ads.',
  category: 'Product design',
  year: '2026',
  role: 'Product design and front-end build',
  audience: 'Marketing teams',
  timeline: 'Since Nov 2026, ongoing',
  team: [
    { name: 'Me', role: 'design and front-end build', ingredient: 'lemon' },
    { name: 'Pranshu Sharma', role: 'new app sidebar and page banner', ingredient: 'onion' },
    { name: 'Taniya Sumbul', role: 'many of the search features and the Meta connections', ingredient: 'chilli' },
  ],
  problem: 'About thirty tools shared one sidebar column, and a new email could go to the wrong people.',
  constraints: ['Interface only', 'No API or database changes', 'Old links had to keep working'],
  decisions: [
    {
      title: 'How to organise 36 search tools',
      chosen: 'Sections in the sidebar, with each section’s tools in one short row.',
      tradeoff: 'You always know where you are. I gave up a shorter sidebar, and some tools take one more click.',
      alternatives: [
        'One flat row, which was already failing at 11 tools',
        'Groups inside the page, which you only saw once you were there',
        'Every tool in the sidebar, where 36 rows buried everything else',
      ],
    },
    {
      title: 'Who a new email goes to',
      chosen: 'Nobody, until you choose. Send stays off until then.',
      tradeoff: 'It adds one decision per email, and no list gets mailed by accident.',
      alternatives: ['An audience already chosen, as before'],
    },
  ],
  process: [
    {
      title: 'Research',
      summary: 'The tools were all there, but nobody could tell where.',
      detail: [
        'About thirty tools shared a single sidebar column, all with the same weight. SEO held 25 tools in two rows of tabs. AI search held 11 in a row that ran off a laptop screen.',
        'Some steps were risky or unfinished. A new email had an audience already chosen, and managing an ad often meant going back to Meta.',
        '[N people or support requests you learned from.]',
      ],
      media: { src: overviewBefore, alt: 'The old SEO page, with two rows of navigation above six score tiles', caption: 'Before: the SEO overview' },
    },
    {
      title: 'Problem',
      summary: 'A marketer’s question is simpler than our menu. Can people find us?',
      detail: [
        'I kept to search, email and ads, and to the interface. SEO and AI search had been separate destinations, so I treated them as one question.',
        '[The number the team agreed to move, if there was one.]',
      ],
    },
    {
      title: 'Design',
      summary: 'Four ways to organise 36 search tools, and what each one cost.',
      detail: 'I compared four structures before choosing one. I wrote down 60 design decisions along the way.',
      media: {
        before: { src: auditBefore, alt: 'The old site audit page, led by a form', caption: 'the site audit opened on a form' },
        after: { src: auditAfter, alt: 'The new Website Health page, led by a score and three fixes', caption: 'it opens on the score and what to fix first' },
      },
    },
    {
      title: 'Testing',
      summary: 'Three things I designed, then changed.',
      detail: [
        'I replaced my first navigation after six days, because the groups stayed invisible until you were already there.',
        'I removed email analytics for repeating the overview. It came back as a way to compare emails with each other.',
        'I designed a full Experiments area for A/B tests. Using it confused even me, so it became one tab.',
      ],
    },
    {
      title: 'Result',
      summary: 'Safer email and one ad builder. The work is still going on.',
      detail: [
        'A new email now starts with no audience, so nothing goes out until you choose who gets it.',
        'Ads now cover the whole job, not just creating a campaign. Google and Meta share one builder, so there is only one to learn.',
        'Screens show sample data for a made-up publisher, Folio Press.',
      ],
      media: [
        {
          before: { src: overviewBefore, alt: 'The old SEO page, with two rows of navigation above six score tiles', caption: 'SEO and AI search were separate places' },
          after: { ...overview, caption: 'one Search Visibility page covers both' },
        },
        {
          before: { src: composerBefore, alt: 'The old email composer, with an audience already selected', caption: 'the audience was already picked' },
          after: { src: composerAfter, alt: 'The new email composer, asking who should get the email', caption: 'you choose who gets it' },
        },
        {
          before: { src: builderBefore, alt: 'The old ad set editor, one long form', caption: 'one long form' },
          after: { src: builderAfter, alt: 'The new campaign builder, with structure, settings and summary side by side', caption: 'structure, settings and summary in view' },
        },
      ],
    },
  ],
  outcomes: [
    { value: '27×', label: 'shorter prompts page with the same data, from 76,871 pixels to 2,836' },
    { value: '5 → 1', label: 'steps to start a campaign: a five-step form became one short pop-up' },
    { value: '[X%]', label: 'a usage result, once people have worked with the new version' },
  ],
  quote: { text: '[A real quote from someone on the team or a user.]', author: '[Name]', role: '[Role]' },
  learnings: ['[Something you’d change about the process.]', '[Something you learned about the users or the team.]'],
  heroImage: overview,
  thumbnail: overview,
  tldr: [
    'About thirty tools shared one sidebar column, and a new email could go to the wrong people.',
    'I gave search one clear structure, made email safer to send and finished the ads journey.',
    'The prompts page went from 76,871 pixels tall to 2,836 with the same data. No usage results yet.',
  ],
  featured: true,
} satisfies CaseStudy
