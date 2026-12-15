import type { ProjectInfo } from '../data/projectData.ts'
import finalProduct from '../assets/SevenSegmentDisplay/finalProductPhoto.jpeg'
import progressBreadboard from '../assets/SevenSegmentDisplay/progressBreadboard.jpeg'
import simulationTest from '../assets/SevenSegmentDisplay/testOnArduinoMCUSimulation.jpeg'

/* Seven-segment display
   Page address: /projects/seven-segment-display   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'School' }], // which list pages it shows on (the first one is where its page lives)
  order: 5, // position on those lists (lower = higher up)
  code: 'U8',
  label: 'School project · Digital Electronics',
  title: 'Seven-segment display',
  subtitle: 'A breadboard logic circuit that spells three-letter English words from a four-button input.',
  status: 'completed',
  facts: [
    { label: 'Class', text: 'Digital Electronics' },
    { label: 'Team', text: 'Individual' },
    { label: 'Dates', text: 'Nov 2024 – Jan 2025' },
  ],
  overview:
    `For Digital Electronics, I designed and built a breadboard logic circuit that displays three-character English words from a four-button input. I applied Boolean algebra, circuit architecture, simulation software, and systematic debugging.`,
  items: [
    { title: 'Logic design',
      text: 'Used Boolean algebra to work out the logic from a four-button input to the display.' },
    { title: 'Simulation',
      text: 'Tested the circuit in simulation software.' },
    { title: 'Build and debug',
      text: 'Built the circuit on a breadboard and debugged it systematically.' },
  ],
  skills: ['Boolean algebra', 'Digital logic', 'Simulation', 'Breadboarding', 'Debugging'],
  timeline: [
    { when: 'Nov 2024', what: 'Started the design', done: true },
    { when: 'Jan 2025', what: 'Finished the working circuit', done: true },
  ],
  mainPhoto: {
    src: finalProduct,
    shows: 'The finished seven-segment display circuit on a breadboard',
    caption: 'The finished circuit.' },
  photos: [
    { src: progressBreadboard, shows: 'The breadboard circuit partway through the build', caption: 'The circuit partway through the build.' },
    { src: simulationTest, shows: 'Testing the circuit in the Arduino microcontroller simulation', caption: 'Testing the circuit in simulation.' },
  ],
  dates: 'Nov 2024 – Jan 2025',
  reflection: 
  `This project taught me how important the planning stage is. 
   Before building, we spent weeks learning Boolean algebra, and 
   I used my equations and simulation as a reference while wiring the breadboard, which made the build easier. 
   I did make mistakes: I shorted a connection and damaged a logic gate IC. 
   But I was able to debug with a logic probe, using my plans to check each connection. 
   If I did it again, I would build and test one small section at a time, such as the logic for each button, before connecting everything. `,
  nextStep: `
    This project made me curious about how logic gate ICs work at the transistor level, 
    which led me to research transistors through YouTube and the ICs' datasheets.
    Next, I'm applying what I learned to designing my 8-bit CPU, where I'll build and test each section on its own before connecting them.
  `,
}

export default project
