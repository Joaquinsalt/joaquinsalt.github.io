/* ==========================================================================
   ABOUT ME AND GOALS  (/about)
   Expands on the homepage without repeating it.
   Anything starting with TODO shows as a dashed "To fill in" box.
   ========================================================================== */

export type AboutCard = { title: string; text: string; link?: { to: string; label: string } }
export type Stop = { when: string; where: string; detail: string }

export const aboutIntro =
  'More about what drives me, how I got here, and where I’m going next.'

/* What I'm interested in */
export const interests: AboutCard[] = [
  { title: 'Low-level hardware', text: 'Computer architecture, integrated circuits, semiconductor devices and digital electronics: how a computer works all the way down.' },
  { title: 'Asynchronous logic', text: 'Null Convention Logic, a way to design CPUs that uses handshake signals instead of a clock.' },
  { title: 'Reading', text: `Light novels, novels and manga. My favorites include Fullmetal Alchemist, Lord of the Mysteries and H. P. Lovecraft.`, link: { to: '/activities/reading', label: 'Reading' } },
]

/* Strengths, each with real evidence */
export const strengths: AboutCard[] = [
  { title: 'Explaining technical ideas', text: 'I taught my UTRGV teammates the differences between USB and CAN so they could choose cameras and sensors that wouldn’t overload our computer.', link: { to: '/research/vla-3d-printing', label: 'UTRGV research' } },
  { title: 'Stepping up', text: 'When our expected lead couldn’t attend each week, I stepped in to lead the team: assigning tasks, setting deadlines and running meetings.', link: { to: '/research/vla-3d-printing', label: 'UTRGV research' } },
  { title: 'Staying calm when presenting', text: 'I covered a teammate’s section when they froze mid-slide, and presented our HUNCH hardware on my own when teammates were away.', link: { to: '/hunch/medical-diagnostic-system', label: 'NASA HUNCH' } },
  { title: 'Teaching myself', text: 'When transistors were beyond the scope of my sophomore class, I taught myself how they work.' },
]

/* What I value */
export const values: AboutCard[] = [
  { title: 'Teamwork', text: `I believe working with a good team makes the best projects, whether that’s building off my teammates’ points during a presentation or coming up with new ideas by talking things through together.` },
]

/* Educational journey, oldest first */
export const journey: Stop[] = [
  { when: '2023', where: 'Science Academy, STISD', detail: 'Started high school. Joined TSA, HYPE and the Engineering Club.' },
  { when: '2024 – 2025', where: 'Digital Electronics', detail: 'Built a seven-segment display circuit and taught myself how transistors work.' },
  { when: '2025', where: 'UTRGV dual enrollment', detail: 'Started college classes at UTRGV (GPA 3.88), commuting to the Edinburg campus each morning at 5:00 AM while finishing high school.' },
  { when: 'Spring 2026', where: 'Certification and outreach', detail: 'Earned the Pearson IT Specialist – Java certification and emailed about 10 UTRGV professors about research internships.' },
  { when: 'Aug 2026', where: 'UTRGV internship and NASA HUNCH', detail: 'Became hardware lead on the UTRGV 3D printer team and started hardware for our NASA HUNCH project.' },
  { when: 'May 2027', where: 'Graduation (expected)', detail: 'Science Academy, GPA 99.287 / 100.' },
]

/* Goals */
export const shortTermGoals: string[] = [
  'Assemble the UTRGV printer and our NASA HUNCH system in Spring 2027',
  'Finish the 8-bit CPU’s architecture',
  'Take more opportunities to speak in public',
  'Graduate from Science Academy in May 2027',
]

export const longTermGoals: string[] = [
  'Earn a B.S. and M.S. in Electrical Engineering, and possibly a PhD',
  'Work as a semiconductor engineer (also exploring hardware engineering and embedded systems)',
]
