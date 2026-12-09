import type { ProjectInfo } from '../data/projectData.ts'

/* AR Sandbox
   Page address: /experience/ar-sandbox   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'experience', group: 'Internships' }], // which list pages it shows on (the first one is where its page lives)
  order: 2, // position on those lists (lower = higher up)
  code: 'U4',
  label: 'Nerdvana STEM',
  title: 'AR Sandbox',
  subtitle: 'An interactive augmented reality (AR) sandbox, built with a four-member team.',
  status: 'completed',
  facts: [
    { label: 'Where', text: 'Nerdvana STEM' },
    { label: 'Role', text: 'Hardware engineer' },
    { label: 'Team', text: 'Four members' },
    { label: 'Dates', text: 'Aug 2026 – Sep 2026' },
  ],
  overview:
    `At Nerdvana STEM, I collaborated as the hardware engineer on a four-member team to develop an interactive augmented reality (AR) sandbox.`,
  items: [
    { title: 'Hardware engineer',
      text: 'Collaborated as the hardware engineer to develop an interactive augmented reality (AR) sandbox.' },
  ],
  skills: ['Hardware', 'Teamwork'],
  timeline: [
    { when: 'Aug 2026', what: 'Started the AR sandbox with a four-member team', done: true },
    { when: 'Sep 2026', what: 'Finished the AR sandbox', done: true },
  ],
  mainPhoto: { shows: 'Photo: the finished AR sandbox with the colored map projected onto the sand', caption: 'The finished AR sandbox.' },
  photos: [
    { shows: 'Photo: the hardware you worked on, set up above the sandbox', caption: 'The hardware above the sandbox.' },
    { shows: 'Photo: someone shaping the sand while the projected map changes', caption: 'The map updates as the sand is moved.' },
    { shows: 'Photo: your team with the finished sandbox', caption: 'Our team with the finished sandbox.' },
  ],
  dates: 'Aug 2026 – Sep 2026',
}

export default project
