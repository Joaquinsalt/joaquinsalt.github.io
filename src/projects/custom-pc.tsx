import type { ProjectInfo } from '../data/projectData.ts'

/* Custom PC build
   Page address: /projects/custom-pc   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'Personal' }], // which list pages it shows on (the first one is where its page lives)
  order: 3, // position on those lists (lower = higher up)
  code: 'U7',
  label: 'Personal project',
  title: 'Custom PC build',
  subtitle: 'Researched, sourced, and assembled my own PC, and learned how each part works.',
  status: 'completed',
  facts: [
    { label: 'Type', text: 'Personal project' },
    { label: 'Dates', text: 'Dec 2025' },
  ],
  overview:
    `I researched, sourced, and assembled my own PC, and studied how each component (for example the SSD) works at the physical level.`,
  items: [
    { title: 'Research and sourcing',
      text: 'Researched and sourced every component myself.' },
    { title: 'Assembly',
      text: 'Assembled the PC.' },
    { title: 'How the parts work',
      text: 'Studied how each component, such as the SSD, works at the physical level.' },
  ],
  skills: ['PC building', 'Component research'],
  timeline: [],
  mainPhoto: { shows: 'Photo: your finished PC, ideally with the side panel off', caption: 'My PC build.' },
  photos: [],
  dates: 'Dec 2025',
  reflection: 'TODO: What did building your own PC teach you, for example about how an SSD works? 3–5 sentences.',
  nextStep: 'TODO: What would you upgrade or build next?',
}

export default project
