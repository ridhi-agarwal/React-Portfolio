import { lazy } from 'react'
import type { Experiment } from '../schema'

export default {
  slug: 'experiment-one',
  title: '[Experiment title one]',
  station: 'Studio',
  oneLiner: '[One line: what you tried and what surprised you.]',
  date: '[Month and year]',
  status: 'fresh',
  thumbnail: null,
  component: lazy(() => import('../../src/experiments/Placeholder.jsx')),
} satisfies Experiment
