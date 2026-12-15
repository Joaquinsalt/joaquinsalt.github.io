import type { ProjectInfo } from '../data/projectData.ts'

/* TEMPLATE: copy this file, rename it (e.g. robot-arm.tsx), and fill it in.
   This copy is ignored because its name starts with _.
   The new page's address will be /<first list's section>/<file name>, e.g. /projects/robot-arm */

/* Optional: your own section, written in normal JSX. Delete it if you don't need it. */
function Extra() {
  return (
    <section>
      <h2 className="label">Anything extra</h2>
      <p className="overview">A diagram, a video, a code snippet... whatever this project needs.</p>
    </section>
  )
}

const project: ProjectInfo = {
  lists: [{ section: 'projects', group: 'Personal' }], // 'research' | 'experience' | 'hunch' | 'projects'
  order: 10, // position on the list (lower = higher up)
  code: 'U12',
  label: 'Personal project',
  title: 'Project name',
  subtitle: 'One sentence on what it is.',
  status: 'in progress', // 'planned' | 'in progress' | 'tested' | 'completed'
  dates: 'Month 2027 – Present',
  facts: [
    { label: 'Type', text: 'Personal project' },
    { label: 'Dates', text: 'Month 2027 – Present' },
  ],
  overview: `A short paragraph: the problem, what you did, and what came of it.`,
  items: [
    { title: 'First thing you did', text: 'One or two sentences.' },
  ],
  skills: ['Skill one', 'Skill two'],
  timeline: [
    { when: 'Month 2027', what: 'Started', done: true },
  ],
  mainPhoto: { shows: 'Photo: what the main photo should show', caption: 'Caption: what it shows, what you did, why it matters.' }, // add credit: 'Name' if someone else took it
  photos: [],
  Extra, // delete this line if you deleted Extra above

  // Every page needs these two. Start with TODO to show a "To fill in" box until you write it.
  reflection: 'TODO: What did you learn? 3–5 sentences.',
  nextStep: 'TODO: Your next specific step.',

  // Optional sections (delete any you don't need):
  // purpose: 'Why it matters, for someone outside the lab.',
  // question: 'Your research question.',
  // methods: [{ label: 'Tools', text: '...' }],
  // challenge: { users: 'Who it is for', constraints: [{ title: 'Limit', text: '...' }] },
  // results: { expected: ['Goal'], sofar: ['What is actually done'] },
  // feedback: [{ from: 'Mentor', said: 'What they said', changed: 'What I changed' }],
}

export default project
