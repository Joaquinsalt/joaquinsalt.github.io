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
    { label: 'Role', text: 'Software developer' },
    { label: 'Team', text: 'Four members' },
    { label: 'Dates', text: 'Aug 2026 – Sep 2026' },
  ],
  overview:
    `At Nerdvana STEM, I collaborated as the software developer on a four-member team to develop an interactive augmented reality (AR) sandbox.`,
  items: [
    { title: 'Software developer',
      text: 'Collaborated as the software developer to upgrade the software.' },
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
  purpose: `The AR sanbox was a project to develop a plug in play AR sandbox to give to schools to inspire more students in STEM. It is a hands on example on how topological 
    layers work.
  `,
  reflection: 'I learned how to read documentation as the documentation for this project was very not good.',
  nextStep: 'I want to get better at using the terminal. Getting a certifcation in Bash or Git',
}

export default project
