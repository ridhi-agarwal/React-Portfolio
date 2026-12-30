import screens from '../../src/assets/work/easyledger/screens.png?wide'
import cards from '../../src/assets/work/easyledger/cards.png?wide'
import type { CaseStudy } from '../schema'

const overview = { src: screens, alt: 'EasyLedger screens: home, parties, transactions and voice recording' }

export default {
  slug: 'easyledger',
  order: 2,
  title: 'EasyLedger',
  oneLiner: 'Shopkeepers keep accounts in their heads because apps ask for more work than paper. EasyLedger lets them just say it.',
  category: 'Product design',
  year: '[Year]',
  role: 'UX/UI designer',
  audience: 'Shopkeepers',
  timeline: '5–6 weeks',
  team: [
    { name: 'Me', role: 'UX/UI designer', ingredient: 'lemon' },
    { name: 'My father', role: 'runs the shop', ingredient: 'ginger' },
  ],
  problem: 'Ledger apps ask a busy shopkeeper to type, which is more work than paper.',
  constraints: ['It can’t be more work than paper', 'A shop runs on credit, not just cash', 'Android, in Hindi, English or Hinglish'],
  opening: {
    quote: 'Jo kaam main already kar raha hoon, usme extra effort kyun daalu?',
    translation: 'Why should I put in extra effort for something I’m already doing?',
    story: [
      'That’s what my father said when I asked why he hadn’t switched to a digital ledger. He has run a small business for decades. Every day he tracks who owes him money, who he owes and how much cash he has, all in his head, backed by a handwritten register.',
      'This project started there. Not with a competitive analysis, but with watching someone I know manage a genuinely complex financial operation using memory and paper.',
    ],
  },
  decisions: [
    {
      title: 'Two colours for money, or four',
      chosen: 'Four, on two axes: cash or credit, and money in or money out. Plus and minus appear only when cash has moved.',
      tradeoff: 'It breaks from the green and red that finance apps use. But with two colours I had to read the labels to tell the rows apart, and colour is supposed to remove that doubt.',
      alternatives: ['Green for money in and red for money out. I started there, then got confused: does red mean “I paid someone” or “someone hasn’t paid me”?'],
    },
    {
      title: 'How he records a sale',
      chosen: 'By voice, as the main action. He has little time during shop hours, and people already describe a sale out loud.',
      tradeoff: 'AI can mishear, so every entry needs a check before it’s saved.',
      alternatives: ['A form, where he types names and taps categories: double the effort for the same result'],
    },
    {
      title: 'When an entry gets saved',
      chosen: 'Only after he confirms what the AI understood. There is no auto-save.',
      tradeoff: 'It’s one more tap every time. But mistakes with money lose trust quickly, and a bad record is harder to fix once it’s saved.',
      alternatives: ['Saving as soon as he stops speaking'],
    },
  ],
  process: [
    {
      title: 'Research',
      summary: 'Three observations that changed how I thought about this.',
      detail: [
        {
          title: 'The ledger is not the primary system. Memory is.',
          text: 'Before opening anything, he knows who owes him, whom he owes, which customer always pays and which one avoids it. The register is a backup of memory. It’s insurance, not infrastructure.',
        },
        {
          title: 'Transactions happen fast. Recording happens much later.',
          text: 'In a typical hour, one customer takes goods on credit, another pays part of an old debt, a supplier calls about a payment and two cash sales happen. He makes a mental note, sometimes a scrap-paper one, and updates the register when the shop is quiet.',
        },
        {
          title: 'It’s not a technology problem. It’s an effort problem.',
          text: 'He uses WhatsApp daily, reads UPI messages and video-calls family. But an app that asks him to type names, tap categories and find the right screen is asking for double the effort for the same result.',
        },
      ],
    },
    {
      title: 'Problem',
      summary: 'Recording a sale has to take less effort than writing it down.',
      detail: [
        'That gave me three rules.',
        { title: 'Voice first', text: 'People naturally describe a transaction out loud. Making them fill in a form adds effort and puts them off.' },
        { title: 'Clarity over more features', text: 'Too many options at once feel overwhelming, so the home screen shows only what he needs.' },
        { title: 'Fewer choices at a time', text: 'People hesitate when several actions look equally important, so there is one main one.' },
      ],
    },
    {
      title: 'Design',
      summary: 'I mapped the app to what he already does, not to features.',
      detail: [
        { title: 'Home replaces the morning mental accounting', text: 'He already has a rough idea of where he stands. One screen confirms it: today’s balance, today’s cash, what he owes and what customers owe him.' },
        { title: 'Record replaces the scrap-paper note', text: 'The shop is busy and he can’t stop to type. Recording had to be faster than writing, or it would never be used at the right time.' },
        { title: 'Parties replace the page for each person', text: 'Everyone gets their own ledger, with a balance and full history. It mirrors the khata book, because he already thinks that way.' },
        { title: 'Transactions replace the evening reconciliation', text: 'Entries are grouped by date, latest first, like the payment apps he already knows.' },
        { title: 'Four colours, no ambiguity', text: 'Green: money arrived. Red: money left. Blue: you’re owed. Amber: you owe. An amount you’re still owed never gets a plus sign, because you haven’t received it yet.' },
      ],
      media: { src: cards, alt: 'Four confirmation cards: payment received, payment made, to collect and to pay, each in its own colour', caption: 'One colour for each kind of entry' },
    },
    {
      title: 'Testing',
      summary: '[What testing changed.]',
      detail: '[Test with 5 shopkeepers: can they record a credit sale without help?]',
    },
    {
      title: 'Result',
      summary: 'The finished flow: tap Record, say it, check it, confirm.',
      detail: [
        { title: 'Tap and speak', text: 'Record is always in the bottom bar, and the mic is live the moment he taps it. He says it his way: “Ramesh ne 500 diye” or “Sharma ko 1000 ka maal diya udhaar.”' },
        { title: 'The AI fills in the entry', text: 'Groq Whisper writes down what he said, and Llama 3.3 picks out the type, amount, name and mode. Someone new gets their own ledger automatically.' },
        { title: 'He checks it before it’s saved', text: 'He sees exactly what the AI understood. If something is missing, Confirm stays off until it’s filled in.' },
        { title: 'Setting up asks for little', text: 'Language comes first, because everything after it depends on that choice. Then three short slides he can skip. Sign-up waits until he has seen what the app does, and the mic permission waits until he first taps Record.' },
      ],
    },
  ],
  outcomes: [
    { value: '[X sec]', label: 'to record a sale by voice, compared with his register' },
    { value: '[N of 5]', label: 'shopkeepers who recorded a credit sale without help' },
    { value: '[X/5]', label: 'how easy they found it' },
  ],
  quote: { text: '[What your father said after trying it.]', author: 'My father', role: 'runs the shop' },
  learnings: [
    'Simplicity over aesthetics. Making something less complex helps people more than making it visually rich.',
    'Finishing quickly over having more options. People value getting the important task done.',
    'Trust is critical with money. A simple step to confirm makes people trust it more.',
  ],
  heroImage: overview,
  thumbnail: overview,
  tldr: [
    'Ledger apps ask a busy shopkeeper to type, which is more work than paper.',
    'I designed one he can talk to, which checks what it heard before saving.',
    '[The result, with a number.]',
  ],
  featured: true,
} satisfies CaseStudy
