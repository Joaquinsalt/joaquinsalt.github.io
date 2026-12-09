import { trace, BEND, SIDE_GAP } from './pcb.ts'
import type { Page, TraceDef } from './pcb.ts'

/* ==========================================================================
   PROJECT PAGE TRACES  (UTRGV research, NASA HUNCH and AR Sandbox pages)
   All three pages share this list. How to edit: see the guide at the top of
   src/traces/homeTraces.ts. A trace whose element isn't on a page (for
   example a second "What I did" chip on a page with only one) is just skipped.
   ========================================================================== */

/* name: [CSS selector, which match on the page (0 = first, 1 = second...)] */
export const PROJECT_ELEMENTS = {
  content: ['.proj-head', 0], // the main column (use its left / right edges)
  title: ['.proj-head h1', 0],
  glance: ['.glance', 0], // "At a glance" card
  mainPhoto: ['.proj-main .photo-box', 0],
  overview: ['.proj-overview .overview', 0],
  skills: ['.skills', 0], // "Skills used" card
  chip1: ['.proj-chips .chip', 0], // "What I did" chips, left to right, top to bottom
  chip2: ['.proj-chips .chip', 1],
  timeline: ['.timeline', 0],
  gallery: ['.gallery', 0],
} as const

type P = Page<typeof PROJECT_ELEMENTS>

/* Handy lines that run through the empty gaps */
const leftSide = (p: P) => Math.max(12, p.content.left - SIDE_GAP) // x, just left of the main column
const rightSide = (p: P) => Math.min(p.width - 12, p.content.right + SIDE_GAP) // x, just right of it

export const PROJECT_TRACES: TraceDef<typeof PROJECT_ELEMENTS>[] = [
  {
    name: '"At a glance" card down into the main photo',
    startDelay: 0.6,
    every: 5,
    draw: (p) => trace(p.glance.centerX, p.glance.bottom).downTo(p.mainPhoto.top),
  },
  {
    name: 'Via after the title to the left of the "At a glance" card',
    startDelay: 1.6,
    every: 5.5,
    draw: (p) => {
      const end = p.title.textRight + 40
      return trace(p.glance.left, p.title.textMiddle + BEND).leftTo((p.glance.left + end) / 2).upLeft(BEND).leftTo(end).via()
    },
  },
  {
    name: 'Left side, down past the photo, into the first "What I did" chip',
    startDelay: 0.4,
    every: 8,
    draw: (p) =>
      trace(leftSide(p), p.content.centerY)
        .via()
        .downTo(p.chip1.leftPin(1)[1])
        .rightTo(p.chip1.leftPin(1)[0]),
  },
  {
    name: 'Second "What I did" chip, up the right side, into the Skills card',
    startDelay: 2.2,
    every: 7,
    draw: (p) =>
      trace(p.chip2.rightPin(1))
        .rightTo(rightSide(p))
        .upTo(p.skills.centerY)
        .leftTo(p.skills.right),
  },
  {
    name: 'Skills card bottom to a via',
    startDelay: 3,
    every: 5.6,
    draw: (p) => trace(p.skills.left + p.skills.width * 0.25, p.skills.bottom).down(22).downLeft(BEND).down(10).via(),
  },
  {
    name: 'First chip pin 3 out to a via',
    startDelay: 1.2,
    every: 4.8,
    draw: (p) => trace(p.chip1.leftPin(3)).left(14).downLeft(BEND).via(),
  },
  {
    name: 'Second chip pin 3 out to a via',
    startDelay: 1.9,
    every: 5,
    draw: (p) => trace(p.chip2.rightPin(3)).right(14).downRight(BEND).via(),
  },
  {
    name: 'Timeline, down the left side to a via beside the photos',
    startDelay: 2.8,
    every: 6.4,
    draw: (p) => trace(p.timeline.left, p.timeline.top + 7).leftTo(leftSide(p)).downTo(p.gallery.top + 40).via(),
  },
]
