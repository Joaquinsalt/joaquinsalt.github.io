import type { ProjectInfo } from '../data/projectData.ts'

/* 8-bit CPU
   Page address: /projects/8-bit-cpu   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'Personal' }], // which list pages it shows on (the first one is where its page lives)
  order: 1, // position on those lists (lower = higher up)
  code: 'U3',
  label: 'Personal project',
  title: '8-bit CPU',
  subtitle: 'Designing the architecture of a custom 8-bit CPU to learn how computers work.',
  status: 'in progress',
  facts: [
    { label: 'Type', text: 'Personal project' },
    { label: 'Role', text: 'Sole designer' },
    { label: 'Dates', text: 'Aug 2026 – Present' },
  ],
  overview:
    `I am designing the architecture of a custom 8-bit CPU on my own. Right now I am researching instruction sets and datapath options, exploring digital logic, processor architecture, and hardware design principles.`,
  items: [
    { title: 'Instruction sets',
      text: 'Researching instruction sets to decide what my CPU will be able to do.' },
    { title: 'Datapath',
      text: 'Researching datapath options for how data moves through the CPU.' },
    { title: 'Architecture',
      text: 'Using that research to design the CPU’s architecture, applying digital logic and hardware design principles.' },
  ],
  skills: ['Digital logic', 'Processor architecture', 'Hardware design'],
  timeline: [
    { when: 'Aug 2026', what: 'Started researching instruction sets and datapaths', done: true },
  ],
  mainPhoto: { shows: 'Image: your CPU architecture diagram', caption: 'The CPU’s architecture.' },
  photos: [],
  dates: 'Aug 2026 – Present',
  reflection: 'TODO: What have you learned so far from researching instruction sets and datapaths? What surprised you or was hardest to understand? 3–5 sentences.',
  nextStep: 'Settle the instruction set and datapath, so I can finish the CPU’s architecture.',
}

export default project
