import { lazy } from 'react'
import type { Experiment } from '../schema'

export default {
  slug: 'count-it-in',
  title: 'Count it in',
  station: 'Floor',
  oneLiner: 'Set the tempo, then put four moves in your own order.',
  date: '2026-12',
  status: 'fresh',
  thumbnail: null,
  component: lazy(() => import('../../src/experiments/count-it-in/CountItIn.jsx')),
} satisfies Experiment
