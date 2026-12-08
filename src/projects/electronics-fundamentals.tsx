import type { ProjectInfo } from '../data/projectData.ts'

/* Electronics fundamentals
   Page address: /research/electronics-fundamentals   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'research', group: 'Self-directed' }], // which list pages it shows on (the first one is where its page lives)
  order: 3, // position on those lists (lower = higher up)
  code: 'U11',
  label: 'Self-directed learning',
  title: 'Electronics fundamentals',
  subtitle: 'Teaching myself how transistors and core components work, using Practical Electronics for Inventors as my reference.',
  status: 'in progress',
  facts: [
    { label: 'Type', text: 'Self-directed learning' },
    { label: 'Reference', text: 'Practical Electronics for Inventors' },
    { label: 'Dates', text: '2024 – Present' },
  ],
  overview:
    `When transistors came up as a topic beyond the scope of my sophomore class, I taught myself how they work. Since 2026 I have been studying electricity and core components (capacitors, resistors, inductors, and batteries) and diode types (Zener, PIN, and Schottky) with Practical Electronics for Inventors, which I also use as a reference for my project circuits.`,
  items: [
    { title: 'Transistors',
      text: 'Taught myself how transistors work after the topic was beyond the scope of my sophomore class (2024–2025).' },
    { title: 'Core components',
      text: 'Studying electricity and core components: capacitors, resistors, inductors, and batteries.' },
    { title: 'Diodes',
      text: 'Studying diode types, including Zener, PIN, and Schottky diodes.' },
    { title: 'Reference for projects',
      text: 'Using Practical Electronics for Inventors as a reference for my project circuits.' },
  ],
  skills: ['Circuit fundamentals', 'Transistors', 'Diodes', 'Self-teaching'],
  timeline: [
    { when: '2024 – 2025', what: 'Taught myself how transistors work', done: true },
    { when: '2026', what: 'Started Practical Electronics for Inventors', done: true },
  ],
  mainPhoto: { shows: 'Photo: your copy of Practical Electronics for Inventors with your notes', caption: 'My main electronics reference.' },
  photos: [],
  dates: '2024 – Present',
}

export default project
