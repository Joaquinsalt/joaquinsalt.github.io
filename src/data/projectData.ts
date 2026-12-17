import type { ComponentType } from 'react'
import type { Status } from './homeData.ts'

/* ==========================================================================
   PROJECT PAGES
   Each project is its own file in src/projects/. This file finds them all.

   To ADD a project:    copy src/projects/_template.tsx, rename it, fill it in.
                        The file name becomes its address, e.g. robot-arm.tsx
                        -> /projects/robot-arm. It shows up on its list by itself.
   To REMOVE a project: delete its file.
   Files starting with _ are ignored (that's how the template stays hidden).

   Not written yet? Start the text with TODO, e.g.
     reflection: `TODO: What did you learn?`
   It shows on the page as a dashed "To fill in" box until you replace it.
   ========================================================================== */

export type Item = { title: string; text: string }
export type Fact = { label: string; text: string }
/* A grey box that says what photo goes there. When you have the photo, add src. */
export type Photo = {
  shows: string      // what the photo shows (also read aloud by screen readers)
  caption: string
  src?: string       // the imported photo; leave out to show a placeholder box
  fit?: 'cover' | 'contain' // 'contain' = show the whole image, no cropping (good for diagrams)
  focus?: string     // which part stays in view when it crops, e.g. 'top' or 'center 20%'
  credit?: string    // who took it, if not you, e.g. 'NASA HUNCH'
  video?: string     // the imported video (.mp4); src is then the still shown before it plays
}
export type Milestone = { when: string; what: string; done: boolean }

/* Mentor / reviewer feedback, and what you changed because of it */
export type Feedback = { from: string; said: string; changed: string }

/* The list pages a project can appear on (set up in src/data/sections.ts) */
export type SectionKey = 'research' | 'experience' | 'hunch' | 'projects'
export type ListSpot = { section: SectionKey; group?: string }

/* What you write in each project file */
export type ProjectInfo = {
  lists: ListSpot[]      // which list pages it shows on; the first one is where its page lives
  order: number          // position on those lists (lower = higher up)
  code: string           // chip label, e.g. 'U1'
  label: string          // small gold label, e.g. 'UTRGV research'
  title: string
  subtitle: string
  status: Status
  dates: string          // shown on the list pages
  facts: Fact[]          // "At a glance" card
  overview: string
  items: Item[]          // "What I did" chips (leave empty to hide)
  parts?: Fact[]         // optional bill-of-materials card
  partsLabel?: string
  skills: string[]
  timeline: Milestone[]  // shown as a trace with vias (leave empty to hide)
  mainPhoto?: Photo        // the big photo near the top
  photos: Photo[]        // the gallery (leave empty to hide)
  Extra?: ComponentType  // optional: your own JSX section, shown after "What I did"

  /* Every page ends with these two (the rubric's "what I learned -> next step") */
  reflection: string     // "What I learned": a few sentences in your own words
  nextStep: string       // your next specific step

  /* Optional sections, mainly for research and NASA HUNCH (leave out to hide) */
  question?: string      // research question you're trying to answer
  purpose?: string       // why it matters, written for someone outside the lab
  methods?: Fact[]       // methods and tools
  challenge?: { users: string; constraints: Item[] } // who it's for, and the limits you design within
  results?: { expected: string[]; sofar: string[] } // keeps goals separate from actual results
  feedback?: Feedback[]  // mentor / reviewer feedback and the revisions you made
}

/* What the site adds for you: the address, made from the file name */
export type ProjectPage = ProjectInfo & { slug: string; path: string }

/* Find every file in src/projects/ (except ones starting with _) */
const files = import.meta.glob<{ default: ProjectInfo }>(['../projects/*.tsx', '!../projects/_*.tsx'], { eager: true })

export const allProjects: ProjectPage[] = Object.entries(files)
  .map(([file, mod]) => {
    const slug = file.split('/').pop()!.replace(/\.tsx$/, '')
    const info = mod.default
    return { ...info, slug, path: `/${info.lists[0].section}/${slug}` }
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
