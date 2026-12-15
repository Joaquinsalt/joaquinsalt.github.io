import { trace, BEND, SIDE_GAP } from './pcb.ts'
import type { Page, TraceDef } from './pcb.ts'

/* ==========================================================================
   CONTACT + RESUME PAGE TRACES
   Both pages share this list. How to edit: see the guide at the top of
   src/traces/homeTraces.ts. A trace whose element isn't on a page is skipped
   (the card traces only draw on Contact, the viewer traces only on Resume).
   ========================================================================== */

/* name: [CSS selector, which match on the page (0 = first, 1 = second...)] */
export const PAGE_ELEMENTS = {
  content: ['.section-head', 0], // the main column (use its left / right edges)
  title: ['.section-head h1', 0],
  intro: ['.section-head .subtitle', 0],
  firstCard: ['.section-list .chip', 0], // Contact: first card (left column)
  rightCard: ['.section-list .chip:nth-child(2)', 0], // Contact: first card in the right column
  viewer: ['.pdf-viewer', 0], // Resume: the document frame
} as const

type P = Page<typeof PAGE_ELEMENTS>

const leftSide = (p: P) => Math.max(12, p.content.left - SIDE_GAP) // x, just left of the main column
const rightSide = (p: P) => Math.min(p.width - 12, p.content.right + SIDE_GAP) // x, just right of it

export const PAGE_TRACES: TraceDef<typeof PAGE_ELEMENTS>[] = [
  /* --- Contact page --- */
  {
    name: 'Via beside the title, down the left side, into the first contact card',
    startDelay: 0.4,
    every: 6,
    draw: (p) =>
      trace(leftSide(p), p.title.textMiddle).via().downTo(p.firstCard.leftPin(1)[1]).rightTo(p.firstCard.leftPin(1)[0]),
  },
  {
    name: 'Via after the intro, down the right side, into the right-column contact card',
    startDelay: 1.4,
    every: 7,
    draw: (p) =>
      trace(p.intro.textRight + 40, p.intro.textMiddle)
        .via()
        .rightTo(rightSide(p))
        .downTo(p.rightCard.rightPin(1)[1])
        .leftTo(p.rightCard.rightPin(1)[0]),
  },
  {
    name: 'First contact card pin 3 out to a via',
    startDelay: 1,
    every: 4.8,
    draw: (p) => trace(p.firstCard.leftPin(3)).left(14).downLeft(BEND).via(),
  },

  /* --- Resume page --- */
  {
    name: 'Via beside the title, down the left side, into the document frame',
    startDelay: 0.4,
    every: 6.5,
    draw: (p) => trace(leftSide(p), p.title.textMiddle).via().downTo(p.viewer.top + 60).rightTo(p.viewer.left),
  },
  {
    name: 'Document frame right side, out and down to a via',
    startDelay: 1.8,
    every: 6,
    draw: (p) => trace(p.viewer.right, p.viewer.top + 140).rightTo(rightSide(p)).down(60).via(),
  },
  {
    name: 'Document frame left side, low, out to a via',
    startDelay: 2.6,
    every: 5.6,
    draw: (p) => trace(p.viewer.left, p.viewer.top + 320).leftTo(leftSide(p) + 12).downLeft(BEND).down(30).via(),
  },
]
