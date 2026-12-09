import { trace, BEND, SIDE_GAP } from './pcb.ts'
import type { Page, TraceDef } from './pcb.ts'

/* ==========================================================================
   HOME PAGE TRACES

   HOW TO READ / EDIT THIS FILE
   ----------------------------
   1. Every trace is one { ... } block in the TRACES list below.
      Delete a block and that trace is gone. Nothing else depends on it.

   2. A trace starts at a point, then you tell it which way to go:

        trace(p.photo.centerX, p.photo.bottom)   start under the photo
          .downTo(p.curious.top)                 go down until the Curious card
          .rightTo(500)                          go right until x = 500
          .down(40)                              go down 40 px
          .via()                                 put a via (gold ring) here

      Moves: up/down/left/right(px), upTo/downTo(y), leftTo/rightTo(x),
      one 45° step: upLeft() upRight() downLeft() downRight(), and via().
      Corners get the 45° bend automatically.

   3. Numbers are pixels.
        x = distance from the LEFT edge of the page   (bigger = further right)
        y = distance from the TOP of the page         (bigger = further down)

   4. "p" holds the live position of everything in ELEMENTS. Each one has:
      left, right, top, bottom, centerX, centerY, width, height,
      textRight / textMiddle (where its text ends),
      and for chips leftPin(1-4) / rightPin(1-4) (pins counted top to bottom).

   5. If a trace can't be drawn (for example an element was renamed), it is
      skipped and a warning shows in the browser console. The rest still draw.

   What  d="M940 89 L787 89"  means in the browser (made for you):
        M940 89 = Move the pen to x=940, y=89     L787 89 = draw a Line to x=787, y=89
   ========================================================================== */

/* Things on the page traces can attach to.
   name: [CSS selector, which match on the page (0 = first, 1 = second...)] */
export const HOME_ELEMENTS = {
  content: ['.hero', 0], // the main column (use its left / right edges)
  photo: ['.photo', 0],
  name: ['.hero h1', 0],
  subtitle: ['.hero .subtitle', 0],
  buttons: ['.hero .buttons', 0],
  collaborative: ['.word-card', 0],
  resourceful: ['.word-card', 1],
  curious: ['.word-card', 2],
  aboutSection: ['.about-goals', 0],
  whoIAm: ['.overview', 0],
  goals: ['.goals', 0],
  featured: ['.featured', 0],
  chipU1: ['.chip', 0],
  chipU2: ['.chip', 1],
  chipU3: ['.chip', 2],
} as const

type P = Page<typeof HOME_ELEMENTS>

/* Handy lines that run through the empty gaps */
const leftSide = (p: P) => Math.max(12, p.content.left - SIDE_GAP) // x, just left of the main column
const rightSide = (p: P) => Math.min(p.width - 12, p.content.right + SIDE_GAP) // x, just right of it
const underCards = (p: P) => (p.collaborative.bottom + p.aboutSection.top) / 2 // y, gap under the 3 cards
const aboveFeatured = (p: P) => (p.whoIAm.bottom + p.featured.top) / 2 // y, gap above "Featured work"
const betweenColumns = (p: P) => (p.whoIAm.right + p.goals.left) / 2 // x, gap between "Who I am" and goals

export const HOME_TRACES: TraceDef<typeof HOME_ELEMENTS>[] = [
  /* --- Right-hand line: photo -> Curious card -> goals card --- */
  {
    name: 'Photo down into the Curious card',
    startDelay: 0.6,
    every: 6,
    draw: (p) => trace(p.photo.centerX, p.photo.bottom).downTo(p.curious.top),
  },
  {
    name: 'Curious card down into the goals card',
    startDelay: 0.9,
    every: 6,
    draw: (p) => trace(p.photo.centerX, p.curious.bottom).downTo(p.goals.top),
  },

  /* --- Hero: from the left side of the photo ring into the space beside the text --- */
  {
    name: 'Photo ring to a via after the name',
    startDelay: 1.4,
    every: 5,
    draw: (p) => {
      const y = p.name.textMiddle
      const end = p.name.textRight + 44
      const start = p.photo.ringLeftAt(y - BEND)
      return trace(start).leftTo((start[0] + end) / 2).downLeft(BEND).leftTo(end).via()
    },
  },
  {
    name: 'Photo ring to a via after the subtitle',
    startDelay: 2.5,
    every: 5.6,
    draw: (p) => {
      const y = p.subtitle.textMiddle
      const end = p.subtitle.textRight + 40
      const start = p.photo.ringLeftAt(y + BEND)
      return trace(start).leftTo((start[0] + end) / 2).upLeft(BEND).leftTo(end).via()
    },
  },
  {
    name: 'Photo ring to a via right of the buttons',
    startDelay: 3.6,
    every: 6.2,
    draw: (p) => {
      const y = p.buttons.textMiddle
      const end = p.buttons.textRight + 170
      const start = p.photo.ringLeftAt(y + BEND)
      return trace(start).leftTo((start[0] + end) / 2).upLeft(BEND).leftTo(end).via()
    },
  },

  /* --- Long trace through the gaps around "Who I am", into chip U1 --- */
  {
    name: 'Left side -> under the cards -> between columns -> above Featured -> chip U1',
    startDelay: 0.5,
    every: 9,
    draw: (p) =>
      trace(leftSide(p), p.content.centerY)
        .via()
        .downTo(underCards(p))
        .rightTo(betweenColumns(p))
        .downTo(aboveFeatured(p))
        .leftTo(leftSide(p))
        .downTo(p.chipU1.leftPin(1)[1])
        .rightTo(p.chipU1.leftPin(1)[0]),
  },

  /* --- Chip U3 up the right side and into the bottom of the goals card --- */
  {
    name: 'Chip U3 -> right side -> above Featured -> goals card',
    startDelay: 2.5,
    every: 7,
    draw: (p) =>
      trace(p.chipU3.rightPin(1))
        .rightTo(rightSide(p))
        .upTo(aboveFeatured(p))
        .leftTo(p.goals.centerX)
        .upTo(p.goals.bottom),
  },

  /* --- Short traces ending in vias --- */
  {
    name: 'Curious card right side to a via',
    startDelay: 2.2,
    every: 5.4,
    draw: (p) => trace(p.curious.right, p.curious.centerY).rightTo(rightSide(p)).down(34).via(),
  },
  {
    name: 'Goals card bottom-left to a via',
    startDelay: 2.4,
    every: 5.2,
    draw: (p) => trace(p.goals.left + p.goals.width * 0.2, p.goals.bottom).down(22).downLeft(BEND).down(14).via(),
  },
  {
    name: 'Goals card bottom-right to a via',
    startDelay: 3.4,
    every: 5.6,
    draw: (p) => trace(p.goals.right - p.goals.width * 0.2, p.goals.bottom).down(22).downRight(BEND).down(14).via(),
  },
  {
    name: 'Chip U1 pin 3 out to a via',
    startDelay: 1,
    every: 4.6,
    draw: (p) => trace(p.chipU1.leftPin(3)).left(14).downLeft(BEND).via(),
  },
  {
    name: 'Chip U3 pin 3 out to a via',
    startDelay: 1.6,
    every: 4.8,
    draw: (p) => trace(p.chipU3.rightPin(3)).right(14).downRight(BEND).via(),
  },
]
