import type { ProjectInfo } from '../data/projectData.ts'
import sandboxDemo from '../assets/ar-sandbox/sandbox-demo.mp4'
import sandboxDemoPoster from '../assets/ar-sandbox/sandbox-demo-poster.webp'
import sandboxInUse1 from '../assets/ar-sandbox/sandbox-in-use-1.webp'
import sandboxInUse2 from '../assets/ar-sandbox/sandbox-in-use-2.webp'
import sandboxInUse3 from '../assets/ar-sandbox/sandbox-in-use-3.webp'

/* AR Sandbox
   Page address: /experience/ar-sandbox   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'experience', group: 'Internships' }], // which list pages it shows on (the first one is where its page lives)
  order: 2, // position on those lists (lower = higher up)
  code: 'U4',
  label: 'Nerdvana STEM',
  title: 'AR Sandbox',
  subtitle: `A plug-and-play augmented reality (AR) sandbox for schools, built with a four-member team.`,
  status: 'completed',
  facts: [
    { label: 'Where', text: 'Nerdvana STEM' },
    { label: 'Role', text: 'Software developer' },
    { label: 'Team', text: 'Four members' },
    { label: 'Dates', text: 'Aug 2026 – Sep 2026' },
  ],
  overview:
    `At Nerdvana STEM, I worked as the software developer on a four-member team building an interactive augmented reality (AR) sandbox. A sensor above the sandbox measures the height of the sand, and a projector shows a color-coded topographic map with contour lines on it, which updates as people dig and build.`,
  items: [
    { title: `Software developer`,
      text: `Worked on upgrading the sandbox’s software, which meant learning how the system worked from its documentation, even where the documentation was incomplete.` },
  ],
  skills: ['Software', 'Reading technical documentation', 'Teamwork'],
  timeline: [
    { when: 'Aug 2026', what: 'Started the AR sandbox with a four-member team', done: true },
    { when: 'Sep 2026', what: 'Finished the AR sandbox', done: true },
  ],
  mainPhoto: { video: sandboxDemo, src: sandboxDemoPoster, fit: 'contain', shows: `Video: people shaping the sand while the projected topographic map changes in real time`, caption: `The AR sandbox in use. Press play.` },
  photos: [
    { src: sandboxInUse1, focus: 'center 60%', shows: `Hands shaping the sand while the color-coded map is projected onto it`, caption: `The map updates as the sand is moved.` },
    { src: sandboxInUse2, focus: 'center 60%', shows: `Close-up of the sandbox with a small shovel and the projected contour lines`, caption: `Contour lines and colors show the height of the sand.` },
    { src: sandboxInUse3, focus: 'center 60%', shows: `Visitors digging in the sandbox while the projected map changes`, caption: `Visitors trying out the sandbox.` },
  ],
  dates: 'Aug 2026 – Sep 2026',
  purpose: `The goal was a plug-and-play AR sandbox that schools can set up easily, to get more students interested in STEM. It’s a hands-on way to learn how topographic maps and contour lines work: as you shape the sand, you can watch the elevation colors and contour lines change.`,
  reflection: `This project taught me how to read and work from technical documentation, even when it’s incomplete. The documentation for this project was poor, so I had to work out how the software fit together on my own.`,
  nextStep: `Get better at using the terminal, for example by earning a certification in Linux command-line basics or Git (such as LPI Linux Essentials or GitHub Foundations).`,
}

export default project
