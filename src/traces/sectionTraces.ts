import { trace, BEND, SIDE_GAP } from './pcb.ts'
import type { Page, TraceDef } from './pcb.ts'

/* ==========================================================================
   LIST PAGE TRACES  (Research, Experience, NASA HUNCH, Projects)
   All four list pages share this list. How to edit: see the guide at the top
   of src/traces/homeTraces.ts. A trace whose element isn't on a page (for
   example a second chip on a list with only one item) is just skipped.
   ========================================================================== */

/* name: [CSS selector, which match on the page (0 = first, 1 = second...)] */
export const SECTION_ELEMENTS = {
  content: ['.section-head', 0], // the main column (use its left / right edges)
  title: ['.section-head h1', 0],
  intro: ['.section-head .subtitle', 0],
  chip1: ['.section-list .chip', 0], // the first chip (left column)
  rightChip: ['.section-list .chip:nth-child(2)', 0], // the first chip in the right column
} as const

type P = Page<typeof SECTION_ELEMENTS>

const leftSide = (p: P) => Math.max(12, p.content.left - SIDE_GAP) // x, just left of the main column
const rightSide = (p: P) => Math.min(p.width - 12, p.content.right + SIDE_GAP) // x, just right of it

export const SECTION_TRACES: TraceDef<typeof SECTION_ELEMENTS>[] = [
  {
    name: 'Via beside the title, down the left side, into the first chip',
    startDelay: 0.4,
    every: 6,
    draw: (p) =>
      trace(leftSide(p), p.title.textMiddle)
        .via()
        .downTo(p.chip1.leftPin(1)[1])
        .rightTo(p.chip1.leftPin(1)[0]),
  },
  {
    name: 'Via after the intro line, right, then down the right side into the first right-column chip',
    startDelay: 1.4,
    every: 7,
    draw: (p) =>
      trace(p.intro.textRight + 40, p.intro.textMiddle)
        .via()
        .rightTo(rightSide(p))
        .downTo(p.rightChip.rightPin(1)[1])
        .leftTo(p.rightChip.rightPin(1)[0]),
  },
  {
    name: 'First chip pin 3 out to a via',
    startDelay: 1,
    every: 4.8,
    draw: (p) => trace(p.chip1.leftPin(3)).left(14).downLeft(BEND).via(),
  },
  {
    name: 'Right-column chip pin 3 out to a via',
    startDelay: 2,
    every: 5.2,
    draw: (p) => trace(p.rightChip.rightPin(3)).right(14).downRight(BEND).via(),
  },
]
