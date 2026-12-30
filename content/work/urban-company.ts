import beforeIcon from '../../src/assets/work/urban-company/before-icon.jpg?phone'
import beforeSteps from '../../src/assets/work/urban-company/before-steps.jpg?phone'
import beforePay from '../../src/assets/work/urban-company/before-pay.jpg?phone'
import iconEmpty from '../../src/assets/work/urban-company/a-empty.png?phone'
import iconTwo from '../../src/assets/work/urban-company/a-two.png?phone'
import barMany from '../../src/assets/work/urban-company/b-many.png?phone'
import barDrawer from '../../src/assets/work/urban-company/b-drawer.png?phone'
import cart from '../../src/assets/work/urban-company/cart.png?phone'
import slots from '../../src/assets/work/urban-company/slots.jpg?phone'
import liveCart from '../../src/assets/work/urban-company/live-cart.png?phone'
import liveSelect from '../../src/assets/work/urban-company/live-select.png?phone'
import liveSlot from '../../src/assets/work/urban-company/live-slot.png?phone'
import type { CaseStudy } from '../schema'

const screens = [
  { src: barMany, alt: 'Home screen with a bar showing services in the cart' },
  { src: barDrawer, alt: 'Drawer listing each service cart' },
  { src: cart, alt: 'One cart holding every service' },
]

export default {
  slug: 'urban-company',
  order: 3,
  title: 'Urban Company cart',
  oneLiner: 'Getting back to a cart took 3–4 taps, and booking two services meant paying twice.',
  category: 'Product design',
  year: '[Year]',
  role: 'Self-started audit and redesign',
  audience: 'People booking home services',
  timeline: '[X weeks]',
  team: [{ name: 'Me', role: 'audit and redesign', ingredient: 'lemon' }],
  problem: 'The cart was hard to get back to, and each service had its own checkout.',
  constraints: ['Not affiliated with Urban Company', 'People still need a way to check out one service', '[Another limit you worked within]'],
  decisions: [
    {
      title: 'How to get back to the cart',
      chosen: '[Which option you’d recommend, and why.]',
      tradeoff: 'Option A is the lighter lift, but there’s no clear way to check out one service on its own. Option B keeps that, but it’s a new pattern that needs real design and development time. It isn’t a quick patch.',
      alternatives: ['Option A: a cart icon that always works', 'Option B: a bar that appears when you need it'],
    },
  ],
  process: [
    {
      title: 'Research',
      summary: 'I found three friction points while using the app day to day.',
      detail: [
        'Urban Company has a rich catalogue and browsing it is smooth. The cart is where it got harder.',
        {
          title: 'The cart icon wasn’t consistently reachable',
          text: 'It looked greyed out and didn’t respond, even after I added services. When I restarted the app, it worked for 2–3 seconds, then stopped again. That suggested a technical fault rather than a design choice.',
        },
        {
          title: 'Returning to the cart took extra steps',
          text: 'From home there was no shortcut. You had to tap a category, pick a sub-category and reach the service page before “View Cart” appeared: 3–4 taps to get back to a cart already in progress.',
        },
        {
          title: 'Booking across categories meant separate payments',
          text: 'Each service in the cart had its own Checkout button. That’s unnecessary effort on a platform that encourages you to book several services.',
        },
      ],
      media: [
        { src: beforeIcon, alt: 'The old home screen, with a cart icon in the header', caption: 'An icon that often didn’t respond' },
        { src: beforeSteps, alt: 'The old app, choosing a service again to reach its cart', caption: 'Back into the service to find the cart' },
        { src: beforePay, alt: 'The old app on a single service, Salon Prime', caption: 'A separate checkout for each service' },
      ],
    },
    {
      title: 'Problem',
      summary: 'People needed one cart, one payment and always a way back.',
      detail: 'I explored two ways back to the cart. Rather than picking one straight away, I wanted to understand what each could, and couldn’t, offer.',
    },
    {
      title: 'Design',
      summary: 'Two directions, three friction points addressed.',
      detail: [
        {
          title: 'Option A: a cart icon that’s always there',
          text: 'The familiar pattern. The icon stays in the header, always responds and shows how many items you have. It mostly means fixing the fault, with nothing new to learn or build.',
        },
        {
          title: 'Option B: a bar that appears when you need it',
          text: 'Home stays clean while the cart is empty. The bar slides up the moment you add a service, and opens a drawer listing every service. From there you can view one service’s cart or check out everything.',
        },
      ],
      media: [
        { src: iconEmpty, alt: 'Option A: the header cart icon with nothing added', caption: 'A: nothing added' },
        { src: iconTwo, alt: 'Option A: the header cart icon with a count', caption: 'A: two services' },
        { src: barMany, alt: 'Option B: a cart bar at the bottom of the home screen', caption: 'B: the bar' },
        { src: barDrawer, alt: 'Option B: a drawer listing each service cart', caption: 'B: the drawer' },
      ],
    },
    {
      title: 'Testing',
      summary: 'What if someone pays too early, or two slots clash?',
      detail: [
        'If you try to pay before choosing time slots, the cart tells you they’re needed. If you pick the same slot for two services, it asks you to change one.',
        '[Who you tested this with, and what changed.]',
      ],
    },
    {
      title: 'Result',
      summary: 'Both options lead to the same place: one cart for everything.',
      detail: 'Every service is visible, the pricing is clear and there’s a single button to pay. Each service gets its own time slot without leaving the cart.',
      media: [
        { src: cart, alt: 'The redesigned cart, with two services, slot selection and one payment button', caption: 'One cart, one payment' },
        { src: slots, alt: 'Choosing a day and start time in a panel over the cart', caption: 'Picking a slot inside the cart' },
      ],
    },
    {
      title: 'Urban Company’s version',
      summary: 'Their revamp validated the direction.',
      detail: 'After I finished, Urban Company shipped a significant revamp. A cart icon that’s always there, one cart, slots chosen inside it and a single payment: their decisions mapped closely to the direction I had arrived at.',
      media: [
        { src: liveCart, alt: 'Urban Company’s live cart, with three services together', caption: 'Live: one cart for every service' },
        { src: liveSelect, alt: 'Urban Company’s live app, listing each service with a button to select its slot', caption: 'Live: a slot for each service' },
        { src: liveSlot, alt: 'Urban Company’s live app, choosing a day and start time', caption: 'Live: picking the day and time' },
      ],
    },
  ],
  outcomes: [
    { value: '2 → 1', label: 'payments when you book two services' },
    { value: '[X]', label: 'taps to get back to the cart, down from 3–4' },
    { value: '[N of 5]', label: 'people who found their way back without help' },
  ],
  quote: { text: '[A real quote from someone who tried it.]', author: '[Name]', role: '[Role]' },
  learnings: ['[Something you’d do differently.]', '[One thing Urban Company’s own revamp did better.]'],
  heroImage: screens,
  thumbnail: screens,
  tldr: [
    'The cart was hard to get back to, and each service had its own checkout.',
    'I put every service in one cart, with one payment.',
    'Urban Company shipped its own revamp shortly after, and it mapped closely to my direction.',
  ],
  featured: true,
} satisfies CaseStudy
