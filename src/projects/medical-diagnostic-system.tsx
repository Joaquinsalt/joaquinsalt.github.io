import type { ProjectInfo } from '../data/projectData.ts'

/* Medical diagnostic system
   Page address: /hunch/medical-diagnostic-system   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'hunch' }], // which list pages it shows on (the first one is where its page lives)
  order: 1, // position on those lists (lower = higher up)
  code: 'U2',
  label: 'NASA HUNCH',
  title: 'Medical diagnostic system',
  subtitle: 'Hardware for a “virtual nurse” that helps astronauts assess symptoms during Mars missions when no doctor is present.',
  status: 'in progress',
  facts: [
    { label: 'Program', text: 'NASA HUNCH, 2026–27' },
    { label: 'Role', text: 'Hardware' },
    { label: 'Team', text: 'Team project' },
    { label: 'Dates', text: 'Aug 2026 – Present' },
  ],
  overview:
    `On a mission to Mars, a crew can be far from any doctor. For NASA HUNCH, my team is building a “virtual nurse” diagnostic system that helps astronauts assess their symptoms on their own. I work on the hardware: I designed the system’s hardware architecture, built its bill of materials, and took apart a commercial blood pressure monitor to find parts we could reuse in our vital-sign sensors. Assembly is planned for winter break and Spring 2027.`,
  items: [
    { title: 'Hardware architecture',
      text: 'Designed the system’s hardware architecture and built the full bill of materials. Assembly is planned for winter break and Spring 2027.' },
    { title: 'Reverse engineering',
      text: 'Reverse-engineered a commercial blood pressure monitor to find components to reuse in the system’s vital-sign sensors.' },
    { title: 'Blood pressure circuit',
      text: 'Designed a blood pressure monitor circuit, using a diode to protect against voltage spikes.' },
    { title: 'Project showcase',
      text: 'Presented the hardware design to adults and students from other schools at a project showcase, including presenting alone when teammates were away.' },
  ],
  skills: ['Hardware architecture', 'Bill of materials', 'Circuit design', 'Reverse engineering', 'Sensors', 'Public speaking'],
  timeline: [
    { when: 'Aug 2026', what: 'Started the hardware architecture and bill of materials', done: true },
    { when: 'Fall 2026', what: 'Reverse-engineered a blood pressure monitor, designed the sensor circuit, presented at the showcase', done: true },
    { when: 'Winter break 2026', what: 'Begin assembling the system', done: false },
    { when: 'Spring 2027', what: 'Finish assembly', done: false },
  ],
  mainPhoto: { shows: 'Photo: your team talking a visitor through the project in front of your display at the showcase', caption: 'Talking visitors through our project at the showcase.' },
  photos: [
    { shows: 'Photo: the whole group at the NASA HUNCH project showcase', caption: 'At the NASA HUNCH project showcase.' },
    { shows: 'Photo: a visitor trying the system on the laptop while your team watches', caption: 'A visitor trying the system while our team watches.' },
    { shows: 'Photo: the outside of your team’s trifold brochure', caption: 'Our project brochure, outside.' },
    { shows: 'Photo: the inside of your team’s trifold brochure', caption: 'Our project brochure, inside.' },
    { shows: 'Photo: the blood pressure monitor you took apart, with its parts laid out', caption: 'Parts from the blood pressure monitor I reverse-engineered.' },
  ],
  dates: 'Aug 2026 – Present',
}

export default project
