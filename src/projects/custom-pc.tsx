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
  // mainPhoto: { shows: 'Photo: your finished PC, ideally with the side panel off', caption: 'My PC build.' },
  photos: [],
  dates: 'Dec 2025',
  reflection: `Building my own PC taught me how to budget a system and prioritize what it needs at a minimum. I also learned how the parts work together: when the PC turns on, the BIOS (UEFI) firmware tests and starts the hardware, a check called the POST, and then loads the operating system. After that, the CPU talks to the graphics card and the SSD over high-speed connections like PCIe and SATA. I also learned how an SSD stores data: each NAND flash memory cell traps electrons in an insulated layer, pushed through a very thin barrier by a high voltage (an effect called quantum tunneling). The trapped charge stays even with the power off, and the amount of charge in each cell stands for 1s and 0s.`,
  nextStep: `Try new operating systems and games on it, and upgrade parts over time, since new PC parts are expensive.`,
}

export default project
