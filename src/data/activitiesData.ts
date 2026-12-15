/* ==========================================================================
   ACTIVITIES, LEADERSHIP AND SERVICE  (/activities)
   Each card: what it is, when, and what it shows about you.
   Anything starting with TODO shows as a dashed "To fill in" box.
   ========================================================================== */

export type Activity = {
  name: string
  role: string
  when: string
  shows: string // the skill it shows (teamwork, responsibility, perseverance...) with an example
  link?: { to: string; label: string }
}

export const activitiesIntro =
  'Leadership in my internship and competition teams, and the clubs and activities I’ve been part of.'

export const leadership: Activity[] = [
  {
    name: 'UTRGV internship team',
    role: 'Stepped in as team lead',
    when: 'Aug 2026 – Present',
    shows: 'Responsibility: when our expected lead couldn’t attend each week, I assigned tasks, set deadlines and ran team meetings. I also made weekly agendas and a shared resource log.',
    link: { to: '/research/vla-3d-printing', label: 'UTRGV research' },
  },
  {
    name: 'NASA HUNCH showcase',
    role: 'Presenter',
    when: 'Fall 2026',
    shows: 'Perseverance: I presented our hardware design to adults and students from other schools, including on my own when teammates were away.',
    link: { to: '/hunch/medical-diagnostic-system', label: 'NASA HUNCH' },
  },
]

export const clubs: Activity[] = [
  // { name: 'Technology Student Association (TSA)', role: 'Member', when: '2023 – 2024', shows: 'TODO: What did you do in TSA, and what skill did it build? One example.' },
  // { name: 'HYPE', role: 'Member', when: '2023 – 2025', shows: 'TODO: What is HYPE, what did you do there, and what did it teach you?' },
  // { name: 'Engineering Club', role: 'Member', when: '2023 – 2025', shows: 'TODO: What did you build or do in Engineering Club? One example.' },
  // { name: 'Archery', role: 'Non-school activity', when: '2023 – 2025', shows: 'TODO: What did archery teach you (focus, patience, practice)? One example.' },
]

/* Shown under the clubs */
export const clubsNote = 'I left school clubs in 2025 to prioritize my dual enrollment schedule at UTRGV.'

/* Volunteering / community service. Add entries here when you have them; the section hides while it's empty. */
export const service: Activity[] = []
