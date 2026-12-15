import type { ProjectInfo } from '../data/projectData.ts'

/* Engineering Design and Development (EDD)
   Page address: /projects/edd   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'School' }], // which list pages it shows on (the first one is where its page lives)
  order: 4, // position on those lists (lower = higher up)
  code: 'U5',
  label: 'School project',
  title: 'Engineering Design and Development (EDD)',
  subtitle: 'Developing a working physical solution to a real-world problem with a four-member team.',
  status: 'in progress',
  facts: [
    { label: 'Type', text: 'School project' },
    { label: 'Team', text: 'Four members' },
    { label: 'Dates', text: 'Aug 2026 – Present' },
  ],
  overview:
    `In Engineering Design and Development, my four-member team is identifying and researching a real-world problem and developing a functional physical engineering solution through an iterative design process.`,
  items: [
    { title: 'Problem research',
      text: 'Identifying and researching a real-world problem.' },
    { title: 'Iterative design',
      text: 'Developing a functional physical solution through an iterative design process.' },
  ],
  skills: ['Engineering design process', 'Research', 'Teamwork'],
  timeline: [],
  mainPhoto: { shows: 'Photo: your team working on the EDD project', caption: 'Our EDD team at work.' },
  photos: [],
  dates: 'Aug 2026 – Present',
  reflection: 'TODO: What have you learned so far from the design process and working in a team of four? 3–5 sentences.',
  nextStep: 'TODO: What is your team’s next step in the design process?',
}

export default project
