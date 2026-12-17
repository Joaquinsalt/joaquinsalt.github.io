import type { ProjectInfo } from '../data/projectData.ts'
import whiteboardWithTeammate from '../assets/research-vla/whiteboard-flowchart-with-teammate.webp'
import whiteboardFlowchart from '../assets/research-vla/whiteboard-flowchart.webp'
import meTyping from '../assets/research-vla/working-in-lab.webp'
import hardwareFlowchart from '../assets/research-vla/hardware-flowchart.webp'
import teamIntroduction from '../assets/research-vla/team-introduction-1.webp'
import seniorPresentation from '../assets/research-vla/college-senior-presentation.webp'
import teamInLab from '../assets/research-vla/team-in-lab.webp'

/* VLA-enabled 3D printing
   Page address: /research/vla-3d-printing   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [
    { section: 'research', group: 'UTRGV internship' },
    { section: 'experience', group: 'Internships' },
  ], // which list pages it shows on (the first one is where its page lives)
  order: 1, // position on those lists (lower = higher up)
  code: 'U1',
  label: 'UTRGV research',
  title: 'VLA-enabled 3D printing',
  subtitle: 'A large-format Voron 2.4 3D printer with a camera-based machine learning system that detects print defects.',
  status: 'in progress',
  facts: [
    { label: 'Where', text: 'UTRGV Manufacturing Department' },
    { label: 'Role', text: 'Hardware lead' },
    { label: 'Team', text: 'Four members' },
    { label: 'Dates', text: 'Aug 2026 – Present' },
  ],
  overview:
    `For my UTRGV internship, my team is building a large-format Voron 2.4 3D printer that watches itself print. Cameras capture every layer, and a machine learning model looks for defects. Our goal is a printer that performs on par with commercial printers such as Bambu Lab and Prusa. I lead the hardware design: I planned how the printer is put together, chose its parts, and planned the vision system that the defect detection runs on. When our expected lead could not attend each week, I stepped in to lead the team.`,
  items: [
    { title: 'Hardware architecture',
      text: 'Designed the printer’s hardware architecture and built the full bill of materials.' },
    { title: 'Vision system',
      text: 'Planned three stereo depth cameras that capture every layer for YOLO-based defect detection.' },
    { title: 'Motor buffer circuit',
      text: 'Planned a buffer circuit for the closed-loop motors, to be prototyped on a breadboard before moving to a custom PCB. Assembly is set for Spring 2027.' },
    { title: 'Leading the team',
      text: 'Stepped in to lead when the expected lead could not attend weekly: assigned tasks, set deadlines, and ran team meetings.' },
    { title: 'Agendas and resource log',
      text: 'Created weekly agendas and a shared resource log so teammates could get up to speed without searching from scratch.' },
    { title: 'Teaching USB and CAN',
      text: 'Taught teammates the differences between USB and CAN, and USB low/full/high-speed transfer rates, so they could pick cameras and sensors that would not overload the host computer.' },
    { title: 'Wiring pinout',
      text: 'Shared the main controller board’s pinout and documentation and helped teammates complete the wiring pinout.' },
    { title: 'Presenting',
      text: 'Presented the project to the internship advisor, college students, and an audience of several dozen, and covered a teammate’s section when they froze mid-slide.' },
  ],
  partsLabel: 'Bill of materials highlights',
  parts: [
    { label: 'Motion', text: 'Closed-loop motors' },
    { label: 'Printhead', text: 'Stealthburner / Clockwork 2' },
    { label: 'Bed', text: '750 W heated bed' },
    { label: 'Power', text: 'Filtered power entry module' },
    { label: 'Host computer', text: 'Jetson Orin Nano Super' },
    { label: 'Vision', text: 'Three stereo depth cameras, YOLO defect detection' },
  ],
  skills: ['Hardware architecture', 'Bill of materials', 'Circuit design', 'USB and CAN protocols', 'Pinouts and wiring', 'Team leadership', 'Public speaking', 'Documentation'],
  timeline: [
    { when: 'Aug 2026', what: 'Joined the team; started the hardware architecture and bill of materials', done: true },
    { when: 'Fall 2026', what: 'Planned the vision system and the motor buffer circuit; presented the project', done: true },
    { when: 'Spring 2027', what: 'Prototype the buffer circuit on a breadboard, then a custom PCB; assemble the printer', done: false },
  ],
  mainPhoto: { src: whiteboardWithTeammate, focus: 'center 37%', shows: 'Joaquin drawing the printer’s system flowchart on a whiteboard while a teammate watches', caption: 'Mapping out the system on the whiteboard with a teammate.' },
  photos: [
    { src: meTyping,focus: 'center 28%', shows: 'Joaquin working at a desk in the lab with a laptop and notebook', caption: 'Working through the printer’s hardware plan in the lab.' },
    { src: whiteboardFlowchart, shows: 'Joaquin and a teammate at a whiteboard covered in the flowchart', caption: 'Planning how the parts of the printer connect.' },
    { src: hardwareFlowchart, fit: 'contain', shows: 'Flowchart of the printer’s hardware architecture', caption: 'The printer’s hardware architecture.' },
    { src: teamIntroduction, shows: `Joaquin’s team, in matching shirts, introducing themselves to the UTRGV externship program and Los Alamos National Laboratory`, caption: `Introducing our team to the UTRGV externship program and Los Alamos National Laboratory (LANL).` },
    { src: seniorPresentation, focus: 'center 30%', shows: `Joaquin and other students listening to a college senior explain their project`, caption: `Learning from a college senior’s project presentation.` },
    { src: teamInLab, focus: 'center 85%', shows: `Joaquin’s team taking a group selfie in a computer lab next to stacked equipment boxes`, caption: `Our team in the lab.` },
  ],
  dates: 'Aug 2026 – Present',
  purpose:
    `Large 3D prints can run for many hours, and one bad layer can ruin the whole part. Our printer is built to find and fix printing mistakes while it prints: cameras capture every layer and a machine learning model checks each one for defects. The goal is a printer that performs on par with commercial printers such as Bambu Lab and Prusa.`,
  question: 'Can an open-source Voron 2.4 printer that photographs every layer with three stereo depth cameras and runs a YOLO-based defect detector not only detect print failures (spaghetti, layer shift, warping, blobbing) as reliably as the closed-source detection on Bambu Lab and Prusa printers, but also respond by adjusting printer settings, which those systems cannot do?',
  methods: [
    { label: 'Printer', text: 'Large-format Voron 2.4 with closed-loop motors' },
    { label: 'Vision', text: 'Three stereo depth cameras capturing every layer' },
    { label: 'Defect detection', text: 'YOLO-based machine learning model' },
    { label: 'Host computer', text: 'Jetson Orin Nano Super' },
    { label: 'Connections', text: 'USB and CAN, chosen so cameras and sensors don’t overload the host computer' },
    { label: 'Mentor / lab', text: 'UTRGV Manufacturing Department, Dr. Anthony Medellin' },
  ],
  results: {
    expected: [
      'A large-format printer that detects defects layer by layer while it prints',
      'Performance on par with commercial printers such as Bambu Lab and Prusa',
    ],
    sofar: [
      'Hardware architecture designed and full bill of materials built',
      'Vision system planned (three stereo depth cameras)',
      'Motor buffer circuit planned; breadboard prototype comes next',
      'Printer not assembled yet; assembly is set for Spring 2027',
    ],
  },
  feedback: [
    {
      from: `Our internship advisor`,
      said: `My wiring diagram had the live (hot) and neutral wires swapped, which would have caused a short circuit.`,
      changed: `I corrected the wiring diagram so the live and neutral wires go to the right terminals, and I now double-check power wiring before I finish a diagram.`,
    },
  ],
  reflection: `I have learned how to create hardware and software architecture. I had to read multiple datasheets and silkscreens to see how components would connect and how much power they would pull. This was challenging because we were modifying what
    was on the Voron 2.4 by default, so a lot of information had not been fully documented, such as implementing closed-loop motors with the microcontroller. I have also had to learn the basics of how communication protocols work, mainly
    how they transfer data, such as CAN using differential signals over a twisted pair to prevent interference. I learned how to lead a presentation every time we presented our project to the students and our advisor.
    I learned the importance of pacing myself to prevent burnout, since we only had around 5–6 hours a week for the project, 4 of them in the internship.
  `,
  nextStep: 'Prototype the motor buffer circuit on a breadboard, move it to a custom PCB, and assemble the printer in Spring 2027.',
}

export default project
