/* ==========================================================================
   UPDATE LOG  (/updates)
   Add a new entry at the TOP after each milestone, mentor meeting or presentation:
   milestone -> page changed -> evidence added -> feedback applied -> next action
   ========================================================================== */

export type Update = {
  date: string
  milestone: string
  pages: string // which page(s) changed
  evidence: string // what was added
  feedback: string // feedback applied ('None' if none)
  next: string // next action
}

export const updates: Update[] = [
  {
    date: `Dec 17, 2026`,
    milestone: `Added NASA HUNCH feedback, new photos and interest pages`,
    pages: `NASA HUNCH, UTRGV Research, AR Sandbox, EDD, Activities (archery, reading, gaming, exercise, chess), Home`,
    evidence: `Showcase feedback; sandbox photos and video; team introduction photos; CAD drawing; new headshot`,
    feedback: `Added visitor feedback to the HUNCH page and our plan to move the AI to a local server and a watch-sized design`,
    next: `Start the EDD software and assemble the HUNCH system over winter break`,
  },
  {
    date: `Dec 17, 2026`,
    milestone: `Added NASA HUNCH feedback, new photos and interest pages`,
    pages: `NASA HUNCH, UTRGV Research, AR Sandbox, EDD, Activities (archery, reading, gaming, exercise, chess), Home`,
    evidence: `Showcase feedback; sandbox photos and video; team introduction photos; CAD drawing; new headshot`,
    feedback: `Added visitor feedback to the HUNCH page and our plan to move the AI to a local server and a watch-sized design`,
    next: `Start the EDD software and assemble the HUNCH system over winter break`,
  },
  {
    date: 'Dec 14, 2026',
    milestone: 'Checked the portfolio against the course rubric',
    pages: 'About Me and Goals, Activities, Skills, Update log (new); every project page; Contact; Resume',
    evidence: 'Added “What I learned” and “Next step” to every project, research question and methods to UTRGV Research, users and constraints to NASA HUNCH, and credentials to the Resume page',
    feedback: 'Removed my personal phone number from the Contact page; fixed placeholder text on the homepage',
    next: 'Write my reflections and add mentor and PDR feedback to the research and HUNCH pages',
  },
  {
    date: 'Dec 2026',
    milestone: 'Added photos and documents',
    pages: 'UTRGV Research, NASA HUNCH, Seven-segment display, Barrera Eye Center, Resume, Contact',
    evidence: 'Lab, showcase and build photos with captions; my resume as a scrollable PDF',
    feedback: 'Compressed the photos so pages load faster',
    next: 'Get approval for photos that show other people',
  },
  {
    date: 'Dec 2026',
    milestone: 'Built the portfolio',
    pages: 'Home, Research, Experience, NASA HUNCH, Projects',
    evidence: 'A page for each internship, competition and project, written from my master resume',
    feedback: 'None yet',
    next: 'Add photos and evidence',
  },
]
