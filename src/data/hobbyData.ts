import type { Item, Photo } from './projectData.ts'

/* ==========================================================================
   INTEREST PAGES  (archery, reading, gaming, exercise...)
   Each one is its own file in src/hobbies/. This file finds them all.
   Its page is /activities/<file name>, and it shows on the Activities page.

   To ADD one:    copy any file in src/hobbies/, rename it, fill it in.
   To REMOVE one: delete its file.
   Text that starts with TODO shows as a dashed "To fill in" box.
   ========================================================================== */

export type HobbyInfo = {
  order: number          // position on the Activities page (lower = first)
  title: string
  summary: string        // one line, shown on the Activities page card and under the title
  when: string           // e.g. `2023 – 2025` or `Ongoing`
  facts: { label: string; text: string }[] // "At a glance" card
  overview: string
  favoritesLabel?: string // heading for the pills, e.g. `Favorites`
  favorites?: string[]   // shown as pills
  items: Item[]          // "What I do" cards
  reflection: string     // "What it gives me"
  next?: string          // "What's next": a goal for this interest
  mainPhoto?: Photo      // leave out (or comment out) to hide
  photos: Photo[]        // leave empty to hide
}

export type HobbyPage = HobbyInfo & { slug: string; path: string }

/* Find every file in src/hobbies/ (except ones starting with _) */
const files = import.meta.glob<{ default: HobbyInfo }>(['../hobbies/*.tsx', '!../hobbies/_*.tsx'], { eager: true })

export const allHobbies: HobbyPage[] = Object.entries(files)
  .map(([file, mod]) => {
    const slug = file.split('/').pop()!.replace(/\.tsx$/, '')
    return { ...mod.default, slug, path: `/activities/${slug}` }
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
