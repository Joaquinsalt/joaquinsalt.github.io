import { allProjects } from './projectData.ts'
import type { ProjectPage, SectionKey } from './projectData.ts'

/* The list pages. You don't add projects here: each project file says which
   list(s) it goes on (its "lists" line). This file only sets each list's
   title, intro, and the order of its groups. */

export type Section = {
  key: SectionKey
  path: string // the list page's address
  label: string
  title: string
  intro: string
  groupOrder: string[] // groups shown top to bottom; a group not named here goes at the end
}

export const sections: Section[] = [
  {
    key: 'research',
    path: '/research',
    label: 'Research',
    title: 'Research',
    intro: 'Research through my UTRGV internship, and topics I study on my own.',
    groupOrder: ['UTRGV internship', 'Self-directed'],
  },
  {
    key: 'experience',
    path: '/experience',
    label: 'Experience',
    title: 'Internships and work experience',
    intro: 'Where I have worked on real teams, from engineering internships to my summer job.',
    groupOrder: ['Internships', 'Work'],
  },
  {
    key: 'hunch',
    path: '/hunch',
    label: 'NASA HUNCH',
    title: 'NASA HUNCH',
    intro: 'My NASA HUNCH work, building hardware for problems astronauts face in space.',
    groupOrder: [],
  },
  {
    key: 'projects',
    path: '/projects',
    label: 'Projects',
    title: 'Projects',
    intro: 'Things I have designed and built on my own and in class.',
    groupOrder: ['Personal', 'School'],
  },
    {
    key: 'projects',
    path: '/projects',
    label: 'Projects',
    title: 'Projects',
    intro: 'Things I have designed and built on my own and in class.',
    groupOrder: ['Personal', 'School'],
  },
]

/* The projects on a list, grouped. Worked out from the project files. */
export function groupsOf(section: Section): { title?: string; items: ProjectPage[] }[] {
  const groups = new Map<string, ProjectPage[]>()
  for (const p of allProjects) {
    const spot = p.lists.find((l) => l.section === section.key)
    if (!spot) continue
    const name = spot.group ?? ''
    groups.set(name, [...(groups.get(name) ?? []), p])
  }
  const rank = (name: string) => {
    const i = section.groupOrder.indexOf(name)
    return i === -1 ? section.groupOrder.length : i
  }
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([title, items]) => ({ title: title || undefined, items }))
}

/* The list a project's page belongs to (its first "lists" entry) */
export function sectionOf(item: ProjectPage): Section | undefined {
  return sections.find((s) => s.key === item.lists[0].section)
}
