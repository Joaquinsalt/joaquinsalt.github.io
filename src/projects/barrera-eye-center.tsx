import type { ProjectInfo } from '../data/projectData.ts'
import lensEdgerOpen from '../assets/eyeDoc/lensecutter2.jpg'
// import lensEdger from '../assets/eyeDoc/lensecutter1.jpg'

/* Optical technician
   Page address: /experience/barrera-eye-center   (the file name is the last part of the address) */

const project: ProjectInfo = {
  lists: [{ section: 'experience', group: 'Work' }], // which list pages it shows on (the first one is where its page lives)
  order: 3, // position on those lists (lower = higher up)
  code: 'U9',
  label: 'Work experience',
  title: 'Optical technician',
  subtitle: 'Made prescription eyewear and served as the office’s go-to IT support at Barrera Eye Center.',
  status: 'completed',
  facts: [
    { label: 'Where', text: 'Barrera Eye Center, Brownsville, TX' },
    { label: 'Role', text: 'Optical technician' },
    { label: 'Dates', text: 'Jun – Jul 2025; Jun – Jul 2026' },
  ],
  overview:
    `For two summers I worked as an optical technician at Barrera Eye Center. I produced prescription eyewear every day for a high volume of customers, using a lens edger and a shape-measuring tool and working with the clinic team. I also became the office’s go-to IT support: I troubleshot and repaired PC hardware for coworkers, and in Summer 2026 I planned and budgeted two PCs worth about $1,200 combined.`,
  items: [
    { title: 'Prescription eyewear',
      text: 'Produced prescription eyewear for high-volume customers daily using a lens edger and shape-measuring tool, working with the clinic team.' },
    { title: 'IT support',
      text: 'Troubleshot and repaired PC hardware and served as the office’s go-to IT support for coworkers.' },
    { title: 'PC planning and budget',
      text: 'Planned and budgeted two PCs with a combined value of about $1,200 (Summer 2026).' },
    { title: 'Office',
      text: 'Organized and managed office paperwork and helped maintain the office.' },
  ],
  skills: ['Lens edging', 'PC hardware repair', 'IT support', 'Budgeting', 'Teamwork'],
  timeline: [
    { when: 'Summer 2025', what: 'First summer as an optical technician', done: true },
    { when: 'Summer 2026', what: 'Second summer; planned and budgeted two office PCs', done: true },
  ],
  mainPhoto: { src: lensEdgerOpen, shows: 'The lens edger at Barrera Eye Center with its lid open', caption: 'The lens edger I used to make prescription eyewear.' },
  photos: [
    // { src: lensEdger, shows: 'The lens edger with its lid closed', caption: 'The lens edger, ready to cut a lens.' },
    // { shows: 'Photo: one of the office PCs you planned', caption: 'One of the PCs I planned for the office.' },
  ],
  dates: 'Jun – Jul 2025; Jun – Jul 2026',
  reflection: `This job taught me how to think and work under pressure. for example when I got multiple glasses to make as they kept on piling on eachother, I would have to measure the lense, get their perscription,
    and then use the lense edger, then put the lenses in.  Another thing I learned is patience as when a computer was running slow I was the one to troubleshoot the pproblem.
  `,
  nextStep: `I am using the patience that I gained when helping family with software or phone problems or doing my own electronics projects.`,
}

export default project
