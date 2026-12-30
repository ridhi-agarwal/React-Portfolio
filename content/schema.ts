/*
  The shape of everything in this folder. The build stops if a file doesn't match.
  Only scripts/site-plugin.js runs this file. The site itself imports just the types, so zod never reaches visitors.

  Write anything you don't know yet in [square brackets]: it shows on the page as a gap to fill.
*/
import { z } from 'zod'

const text = z.string().trim().min(1, 'is empty')
const slug = z.string().regex(/^[a-z0-9-]+$/, 'must be lowercase words joined by hyphens')
const url = z.url().or(z.string().startsWith('/'))
/** One thing, or a list of them. */
const oneOrMany = <T extends z.ZodType>(item: T) => z.union([item, z.array(item).min(1)])

/** src is an image imported with ?wide or ?phone (see vite.config.js). */
const image = z.strictObject({
  src: z.object({ src: z.string(), srcset: z.string().optional(), w: z.number(), h: z.number() }),
  alt: text,
  caption: text.optional(),
})

/** The same screen twice, shown as a slider. Captions don't need to say "Before" or "After". */
const comparison = z.strictObject({ before: image, after: image })

/** One finding or idea inside a step, under its own small heading. */
const point = z.strictObject({ title: text, text })

export const INGREDIENTS = ['onion', 'chilli', 'tomato', 'lemon', 'garlic', 'ginger', 'coriander', 'potato'] as const
export const STATIONS = ['Studio', 'Kitchen', 'Court', 'Floor', 'Trail', 'Lab'] as const

export const siteSchema = z.strictObject({
  name: text,
  positioningLine: text,
  /** Words from positioningLine to highlight on the Editorial home page. */
  highlight: text,
  shortBio: text,
  location: text,
  email: z.email(),
  socials: z.array(z.strictObject({ label: text, url })),
  resumeUrl: url,
  availability: text,
}).refine((site) => site.positioningLine.includes(site.highlight), { path: ['highlight'], message: 'must be words from positioningLine' })

export const caseStudySchema = z.strictObject({
  slug, // the same as the file name
  order: z.number().int(),
  title: text,
  oneLiner: text,
  category: z.enum(['Product design', 'Product management', 'Build']),
  year: text,
  role: text,
  /** Who the product is for. "Serves:" on the Explore home page. */
  audience: text,
  timeline: text,
  /** ingredient is who they are in the Explore illustrations: it flies out of the project's card on the home page. Never use photos of teammates. */
  team: z.array(z.strictObject({ name: text, role: text, ingredient: z.enum(INGREDIENTS) })).min(1),
  problem: text,
  constraints: z.array(text).min(1),
  decisions: z.array(z.strictObject({ title: text, tradeoff: text, chosen: text, alternatives: z.array(text).min(1) })).min(1),
  /** What started the project: a real quote, its English, and the story around it. */
  opening: z.strictObject({ quote: text, translation: text, story: oneOrMany(text) }).optional(),
  /** detail: a string is a paragraph, and { title, text } is a point with its own heading. */
  process: z.array(z.strictObject({ title: text, summary: text, detail: oneOrMany(z.union([text, point])), media: oneOrMany(z.union([image, comparison])).optional() })).min(1),
  /** Numbers in value count up in Explore. The first one is also on the home page. */
  outcomes: z.array(z.strictObject({ value: text, label: text })).min(1),
  quote: z.strictObject({ text, author: text, role: text }).optional(),
  learnings: z.array(text).min(1),
  /** One wide image, or several phone screens side by side. */
  heroImage: oneOrMany(image),
  thumbnail: oneOrMany(image),
  /** The short version: the problem, what I did, the result. */
  tldr: z.tuple([text, text, text]),
  featured: z.boolean(),
  /** The case study to read next. Without it, the next one in order. */
  next: slug.optional(),
})

export const experimentSchema = z.strictObject({
  slug, // the same as the file name
  title: text,
  station: z.enum(STATIONS),
  oneLiner: text,
  /** '2027-01' or '2027-01-15' */
  date: text,
  status: z.enum(['fresh', 'simmering', 'archived']),
  /** null shows the station's icon. */
  thumbnail: image.nullable(),
  /** Plays on hover in Explore. */
  previewVideo: z.string().optional(),
  /** Loaded only when opened: lazy(() => import('../../src/experiments/MyExperiment.jsx')) */
  component: z.custom<import('react').ComponentType>((value) => typeof value === 'object' && value !== null).optional(),
  externalUrl: z.url().optional(),
})

export const aboutSchema = z.strictObject({
  intro: z.array(text).min(2).max(3),
  photo: image,
  /** In this order: design, product, build. Explore draws a pencil, a clipboard and a wrench beside them. */
  whatIDo: z.array(z.strictObject({ title: text, text })).length(3),
  /** Newest first. */
  experience: z.array(z.strictObject({ company: text, role: text, start: text, end: text, oneLiner: text })).min(1),
  skills: z.strictObject({ design: z.array(text).min(1), product: z.array(text).min(1), build: z.array(text).min(1) }),
  education: z.array(z.strictObject({ school: text, degree: text, year: text })).min(1),
  hobbies: z.array(z.strictObject({
    station: z.enum(STATIONS),
    title: text,
    text,
    stat: z.strictObject({ value: text, label: text }).optional(),
  })).min(1),
})

export type Site = z.input<typeof siteSchema>
export type CaseStudy = z.input<typeof caseStudySchema>
export type Experiment = z.input<typeof experimentSchema>
export type About = z.input<typeof aboutSchema>
