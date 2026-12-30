import portrait from '../src/assets/ridhi.jpg?wide'
import type { About } from './schema'

export default {
  intro: [
    'I studied IT, then moved into design. I like problems where people already have a way of coping, and the design has to beat it.',
    'My father has run his business from memory and a handwritten register for decades. Asking him why he hadn’t switched to an app taught me to look at effort before features.',
    '[The kind of team and problems you want next.]',
  ],
  photo: { src: portrait, alt: 'Ridhi, smiling, on a terrace with plants behind' },
  whatIDo: [
    { title: 'Design the product', text: 'I take a product from user flows to finished screens and prototypes.' },
    { title: 'Find the effort', text: 'I start with how people already manage, and what a new way would ask of them.' },
    { title: 'Build the front end', text: 'I can build what I design, using HTML, CSS, JavaScript, React and AI coding tools.' },
  ],
  experience: [
    {
      company: 'Lightning Leap Analytics',
      role: 'UI/UX and Graphic Designer',
      start: 'Sep 2026',
      end: 'present',
      oneLiner: 'Redesigning OmniChan, a marketing platform, and building the front end. Search, email and ads so far.',
    },
    {
      company: 'My Ooumph Network',
      role: 'UI/UX Design Intern',
      start: 'Sep 2025',
      end: 'Dec 2025',
      oneLiner: 'Audited the product for usability problems and designed new features, from user flows to finished screens.',
    },
    {
      company: 'Centrelocus',
      role: 'UI Design Intern',
      start: 'Jul 2023',
      end: 'Jun 2024',
      oneLiner: 'Worked on 12+ projects with a cross-functional team, doing research, high-fidelity design and prototypes.',
    },
  ],
  skills: {
    design: ['User flows', 'High-fidelity design', 'Prototypes', 'Usability audits'],
    product: ['User research', '[Product skill]', '[Product skill two]'],
    build: ['HTML', 'CSS', 'JavaScript', 'React', 'AI coding tools'],
  },
  education: [
    { school: 'Shri Ramswaroop Memorial College of Engineering and Management, Lucknow', degree: 'B.Tech in Information Technology', year: '2021 – 2025' },
  ],
  hobbies: [
    { station: 'Floor', title: 'Dance', text: '[The style you dance, and what it gives you.]', stat: { value: '[X years]', label: 'dancing' } },
    { station: 'Kitchen', title: 'Cooking', text: '[The dish you’re known for, or the one you keep getting wrong.]' },
    { station: 'Court', title: 'Sports', text: '[What you play, and who with.]' },
    { station: 'Trail', title: 'Exploring', text: '[A place you’d go back to.]', stat: { value: '[X]', label: 'places explored' } },
    { station: 'Studio', title: 'Design', text: '[What you make when nobody asked for it.]' },
    { station: 'Lab', title: 'Data', text: '[A question you once answered with data.]' },
  ],
} satisfies About
