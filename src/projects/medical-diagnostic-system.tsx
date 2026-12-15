import type { ProjectInfo } from '../data/projectData.ts'
import mePresenting from '../assets/HUNCH26-27/mePresenting.jpg'
import allPeople from '../assets/HUNCH26-27/allPeople.jpg'
import nasaTesting from '../assets/HUNCH26-27/myGroupLookingAtNASAEmployeeTestingItem.jpg'
import brochureOutside from '../assets/HUNCH26-27/outsideBrochure.png'
import brochureInside from '../assets/HUNCH26-27/brochure.png'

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
  mainPhoto: { src: mePresenting, shows: 'Team members in suits talking with a visitor in front of the VITALS display at the showcase', caption: 'Talking visitors through our project at the showcase.' },
  photos: [
    { src: allPeople, shows: 'A large group of students posing together at the NASA HUNCH project showcase', caption: 'At the NASA HUNCH project showcase.' },
    { src: nasaTesting, shows: 'A NASA employee typing on the system’s laptop while team members watch', caption: 'A NASA employee testing our system while our team watches.' },
    { src: brochureOutside, fit: 'contain', shows: 'Outside of the team’s VITALS trifold brochure', caption: 'Our project brochure, outside.' },
    { src: brochureInside, fit: 'contain', shows: 'Inside of the team’s VITALS trifold brochure', caption: 'Our project brochure, inside.' },
    { shows: 'Photo: the blood pressure monitor you took apart, with its parts laid out', caption: 'Parts from the blood pressure monitor I reverse-engineered.' },
  ],
  dates: 'Aug 2026 – Present',
  challenge: {
    users: 'Astronaut crews on long-duration missions to Mars, with no doctor on board.',
    constraints: [
      { title: 'Far from Earth', text: 'A one-way signal between Earth and Mars takes 3–22 minutes, so help from a doctor takes time a crew may not have.' },
      { title: 'Offline', text: 'No internet. Everything has to run on one small computer on board.' },
      { title: 'Plain words', text: 'Crew members describe symptoms the way people really talk, not in medical terms.' },
    ],
  },
  results: {
    expected: [
      'A working “virtual nurse” system with vital-sign sensors that helps astronauts assess symptoms',
    ],
    sofar: [
      'Hardware architecture designed and full bill of materials built',
      'Reverse-engineered a blood pressure monitor to find parts to reuse',
      'Designed the blood pressure circuit, with a diode protecting against voltage spikes',
      'Presented the hardware design at the project showcase',
      'Assembly planned for winter break and Spring 2027',
    ],
  },
  feedback: [
    {
      from: 'TODO: Who reviewed it? (your NASA HUNCH mentor, the PDR reviewers, showcase visitors)',
      said: 'TODO: What feedback did you get at the PDR or showcase?',
      changed: 'TODO: What did you revise in the design because of it?',
    },
  ],
  reflection: 'TODO: What have you learned so far? For example: what reverse-engineering the blood pressure monitor taught you, why the diode matters, or what presenting alone at the showcase was like. 3–5 sentences.',
  nextStep: 'Begin assembling the system over winter break, then finish assembly in Spring 2027.',
}

export default project
