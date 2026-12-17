import type { ProjectInfo } from '../data/projectData.ts'

/* 8-bit CPU
   Page address: /projects/8-bit-cpu   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'Personal' }], // which list pages it shows on (the first one is where its page lives)
  order: 1, // position on those lists (lower = higher up)
  code: 'U3',
  label: 'Personal project',
  title: '8-bit CPU',
  subtitle: 'Designing the architecture of a custom 8-bit CPU to learn how computers work.',
  status: 'in progress',
  facts: [
    { label: 'Type', text: 'Personal project' },
    { label: 'Role', text: 'Sole designer' },
    { label: 'Dates', text: 'Aug 2026 – Present' },
  ],
  overview:
    `I am designing the architecture of a custom 8-bit CPU on my own. Right now I am researching instruction sets and datapath options, exploring digital logic, processor architecture, and hardware design principles.`,
  items: [
    { title: 'Instruction sets',
      text: 'Researching instruction sets to decide what my CPU will be able to do.' },
    { title: 'Datapath',
      text: 'Researching datapath options for how data moves through the CPU.' },
    { title: 'Architecture',
      text: 'Using that research to design the CPU’s architecture, applying digital logic and hardware design principles.' },
  ],
  skills: ['Digital logic', 'Processor architecture', 'Hardware design'],
  timeline: [
    { when: 'Aug 2026', what: 'Started researching instruction sets and datapaths', done: true },
  ],
  // mainPhoto: { shows: 'Image: your CPU architecture diagram', caption: 'The CPU’s architecture.' },
  photos: [],
  dates: 'Aug 2026 – Present',
  reflection: `What surprised me most is that everything a computer does comes down to Boolean algebra. Even calculating how light bounces in a video game is just arithmetic done by ALUs (arithmetic logic units). I also learned that FPGA boards exist, which let you build your own digital circuits in real hardware, and that people describe those circuits with hardware description languages (HDLs) like Verilog, SystemVerilog and VHDL. I learned how to build logic gates out of transistors and how to combine gates into a half adder. I also find other CPU architectures interesting, especially NCL (asynchronous) and neuromorphic designs.`,
  nextStep: `Choose an instruction set and draw a block diagram of the CPU’s datapath, then get an FPGA board to build it on.`,
}

export default project
