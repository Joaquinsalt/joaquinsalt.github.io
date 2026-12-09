import type { ProjectInfo } from '../data/projectData.ts'

/* Semiconductors & asynchronous logic
   Page address: /research/semiconductors-asynchronous-logic   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'research', group: 'Self-directed' }], // which list pages it shows on (the first one is where its page lives)
  order: 2, // position on those lists (lower = higher up)
  code: 'U10',
  label: 'Self-directed research',
  title: 'Semiconductors & asynchronous logic',
  subtitle: 'Studying Null Convention Logic, an asynchronous CPU design, along with semiconductor devices and memristors.',
  status: 'in progress',
  facts: [
    { label: 'Type', text: 'Self-directed research' },
    { label: 'Topics', text: 'Null Convention Logic, semiconductor devices, memristors' },
    { label: 'Dates', text: 'Aug 2026 – Present' },
  ],
  overview:
    `I read UTRGV research on Null Convention Logic (NCL), an asynchronous CPU architecture that uses handshake signaling instead of a clock. I am also studying semiconductor devices and memristors through papers, articles, and videos. To go further, I contacted UTRGV Electrical & Computer Engineering faculty about NCL research.`,
  items: [
    { title: 'Null Convention Logic',
      text: 'Read UTRGV research on NCL, an asynchronous CPU architecture that uses handshake signaling.' },
    { title: 'Semiconductors and memristors',
      text: 'Studying semiconductor devices and memristors through papers, articles, and videos.' },
    { title: 'Reaching out',
      text: 'Researched and emailed about 10 UTRGV professors about research internships (Spring 2026), then contacted ECE faculty about NCL research (Aug 2026).' },
  ],
  skills: ['Reading research papers', 'Digital logic', 'Semiconductor devices', 'Professional outreach'],
  timeline: [
    { when: 'Spring 2026', what: 'Emailed about 10 UTRGV professors about research internships', done: true },
    { when: 'Aug 2026', what: 'Started reading UTRGV research on NCL; contacted ECE faculty', done: true },
  ],
  mainPhoto: { shows: 'Image: a diagram of an NCL circuit or handshake signal from what you read', caption: 'Null Convention Logic.' },
  photos: [],
  dates: 'Aug 2026 – Present',
}

export default project
