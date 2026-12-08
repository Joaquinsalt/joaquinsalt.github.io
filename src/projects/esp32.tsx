import type { ProjectInfo } from '../data/projectData.ts'

/* ESP32 microcontroller exploration
   Page address: /projects/esp32   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'Personal' }], // which list pages it shows on (the first one is where its page lives)
  order: 2, // position on those lists (lower = higher up)
  code: 'U6',
  label: 'Personal project',
  title: 'ESP32 microcontroller exploration',
  subtitle: 'Building circuits with an ESP32 and tracing code down to the hardware registers it writes.',
  status: 'completed',
  facts: [
    { label: 'Type', text: 'Personal project' },
    { label: 'Dates', text: 'Summer 2026' },
  ],
  overview:
    `I built circuits from an ESP32 kit and traced Arduino functions such as digitalWrite down to the memory-mapped I/O register writes underneath, to understand how code actually controls hardware pins.`,
  items: [
    { title: 'Circuits',
      text: 'Built circuits from an ESP32 kit.' },
    { title: 'From code to pins',
      text: 'Traced Arduino functions such as digitalWrite down to memory-mapped I/O register writes.' },
  ],
  skills: ['ESP32', 'Arduino', 'Memory-mapped I/O', 'Breadboarding'],
  timeline: [],
  mainPhoto: { shows: 'Photo: one of your ESP32 circuits on the breadboard', caption: 'An ESP32 circuit from the kit.' },
  photos: [],
  dates: 'Summer 2026',
}

export default project
