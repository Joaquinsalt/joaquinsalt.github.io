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
  reflection: `
  Building my own PC taught me how to budget a system and prioritize what the system needs to do at the minimum. I also learned how the different components communicated 
  from the BIOS using .  I learned that and SSD traps electrons by doing .
  `,
  nextStep: 'Try new operating systems and games. Buying new pc parts expensive...',
}

export default project
