import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/* ==========================================================================
   PCB TRACES  (the circuit lines behind the home page)
   ==========================================================================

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

      Corners get the 45° bend automatically.

   3. Numbers are pixels.
        x = distance from the LEFT edge of the page   (bigger = further right)
        y = distance from the TOP of the page         (bigger = further down)

   4. "p" holds the live position of things on the page (see ELEMENTS).
      Each one has: left, right, top, bottom, centerX, centerY, width, height,
      plus textRight / textMiddle (where its text ends), and for chips
      leftPin(1-4) / rightPin(1-4) (pins counted top to bottom).
      They're measured live, so the traces stay attached at any window size.

   5. If a trace can't be drawn (for example an element was renamed), it is
      skipped and a warning shows in the browser console. The rest still draw.

   What the  d="M940 89 L787 89 L771 105"  text in the browser means
   (you never type it by hand, this file makes it for you):
        M940 89  = Move the pen to x=940, y=89
        L787 89  = draw a Line to x=787, y=89
   ========================================================================== */

/* ---------- Settings ---------- */

const BEND = 16 // size of the 45° corners (px)
const SIDE_GAP = 36 // how far outside the main column the side traces run (px)
const PULSE_SPEED = 240 // how fast the gold pulse moves (px per second)
const PULSE_LENGTH = 34 // length of the gold pulse (px)
const VIA_SIZE = 6 // radius of a via ring (px)

/* ---------- Things on the page that traces can attach to ----------
   name: [CSS selector, which match on the page (0 = first, 1 = second...)] */

const ELEMENTS = {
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

/* ---------- The traces ----------
   startDelay = seconds before its first pulse
   every      = seconds between pulses */

const TRACES: TraceDef[] = [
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
      trace(p.gap.leftSide, p.content.centerY)
        .via()
        .downTo(p.gap.underCards)
        .rightTo(p.gap.betweenColumns)
        .downTo(p.gap.aboveFeatured)
        .leftTo(p.gap.leftSide)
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
        .rightTo(p.gap.rightSide)
        .upTo(p.gap.aboveFeatured)
        .leftTo(p.goals.centerX)
        .upTo(p.goals.bottom),
  },

  /* --- Short traces ending in vias --- */
  {
    name: 'Curious card right side to a via',
    startDelay: 2.2,
    every: 5.4,
    draw: (p) => trace(p.curious.right, p.curious.centerY).rightTo(p.gap.rightSide).down(34).via(),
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

/* ==========================================================================
   You shouldn't need to edit anything below this line.
   ========================================================================== */

type Pt = [number, number]
type Dir = 'up' | 'down' | 'left' | 'right'
type Via = { at: Pt; distance: number }

type Box = {
  left: number
  right: number
  top: number
  bottom: number
  width: number
  height: number
  centerX: number
  centerY: number
  textRight: number // x where the text inside it ends
  textMiddle: number // y of the middle of that text
  leftPin: (n: number) => Pt // chips: pin 1-4 on the left, top to bottom
  rightPin: (n: number) => Pt // chips: pin 1-4 on the right
  ringLeftAt: (y: number) => Pt // round photo: point on the left of the circle at height y
}

type Gaps = {
  leftSide: number // x: a lane just left of the main column
  rightSide: number // x: a lane just right of the main column
  underCards: number // y: the gap under the three word cards
  aboveFeatured: number // y: the gap above "Featured work"
  betweenColumns: number // x: the gap between "Who I am" and the goals card
}

type Page = Record<keyof typeof ELEMENTS, Box> & { width: number; height: number; gap: Gaps }

type TraceDef = { name: string; startDelay: number; every: number; draw: (p: Page) => Trace }

type Drawn = { name: string; points: Pt[]; vias: Via[]; length: number; startDelay: number; every: number }

const STEP: Record<Dir, Pt> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])
const pathLength = (pts: Pt[]) => pts.reduce((sum, pt, i) => (i ? sum + dist(pts[i - 1], pt) : 0), 0)
const toSvgPath = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')

/* The pen that draws one trace. Each move adds to the line; corners get a 45° bend. */
class Trace {
  points: Pt[]
  vias: Via[] = []
  private dir: Dir | null = null // direction of the current straight run
  private runLength = 0 // length of the current straight run
  private usedAtStart = 0 // part of the run already used by the bend before it

  constructor(start: Pt) {
    this.points = [[start[0], start[1]]]
  }

  private get here(): Pt {
    return this.points[this.points.length - 1]
  }

  private go(d: Dir, length: number) {
    if (!(length > 0.5)) return this // nothing to draw
    const [sx, sy] = STEP[d]
    const corner = this.here
    if (this.dir === d) {
      // same direction: just make the current run longer
      this.points[this.points.length - 1] = [corner[0] + sx * length, corner[1] + sy * length]
      this.runLength += length
      return this
    }
    const turning = this.dir !== null && STEP[this.dir][0] !== -sx && STEP[this.dir][1] !== -sy
    if (turning) {
      // cut the corner at 45°
      const [px, py] = STEP[this.dir!]
      const c = Math.max(0, Math.min(BEND, this.runLength - this.usedAtStart, length / 2))
      this.points.pop()
      this.points.push([corner[0] - px * c, corner[1] - py * c], [corner[0] + sx * c, corner[1] + sy * c])
      this.usedAtStart = c
    } else {
      this.usedAtStart = 0
    }
    this.points.push([corner[0] + sx * length, corner[1] + sy * length])
    this.dir = d
    this.runLength = length
    return this
  }

  private diagonal(dx: number, dy: number) {
    const [x, y] = this.here
    this.points.push([x + dx, y + dy])
    this.dir = null
    return this
  }

  /* Move a set distance */
  up(px: number) { return this.go('up', px) }
  down(px: number) { return this.go('down', px) }
  left(px: number) { return this.go('left', px) }
  right(px: number) { return this.go('right', px) }

  /* Move until a set x or y */
  upTo(y: number) { return this.go('up', this.here[1] - y) }
  downTo(y: number) { return this.go('down', y - this.here[1]) }
  leftTo(x: number) { return this.go('left', this.here[0] - x) }
  rightTo(x: number) { return this.go('right', x - this.here[0]) }

  /* A single 45° step */
  upLeft(px = BEND) { return this.diagonal(-px, -px) }
  upRight(px = BEND) { return this.diagonal(px, -px) }
  downLeft(px = BEND) { return this.diagonal(-px, px) }
  downRight(px = BEND) { return this.diagonal(px, px) }

  /* Put a via (gold ring) where the pen is now */
  via() {
    this.vias.push({ at: [...this.here] as Pt, distance: pathLength(this.points) })
    this.dir = null // the next move starts fresh from the via, no bend
    return this
  }
}

function trace(x: number | Pt, y?: number) {
  return new Trace(Array.isArray(x) ? x : [x, y ?? NaN])
}

/* Measure every element in ELEMENTS, relative to the area the traces cover. */
function measurePage(board: HTMLElement): Page {
  const base = board.getBoundingClientRect()
  const boxes: Partial<Record<keyof typeof ELEMENTS, Box>> = {}

  for (const key of Object.keys(ELEMENTS) as (keyof typeof ELEMENTS)[]) {
    const [selector, index] = ELEMENTS[key]
    const el = board.querySelectorAll(selector)[index]
    if (!el) continue
    const r = el.getBoundingClientRect()
    const range = document.createRange()
    range.selectNodeContents(el)
    const t = range.getBoundingClientRect()
    const box = {
      left: r.left - base.left,
      right: r.right - base.left,
      top: r.top - base.top,
      bottom: r.bottom - base.top,
      width: r.width,
      height: r.height,
      centerX: r.left - base.left + r.width / 2,
      centerY: r.top - base.top + r.height / 2,
      textRight: t.right - base.left,
      textMiddle: (t.top + t.bottom) / 2 - base.top,
    }
    // chip pins are drawn by .chip::before/::after in index.css: 4 per side, 18px in from top and bottom
    const pinY = (n: number) => box.top + 18 + ((n - 0.5) * (box.height - 36)) / 4
    const radius = box.width / 2
    boxes[key] = {
      ...box,
      leftPin: (n) => [box.left - 9, pinY(n)],
      rightPin: (n) => [box.right + 9, pinY(n)],
      ringLeftAt: (y) => [box.centerX - Math.sqrt(Math.max(0, radius ** 2 - (y - box.centerY) ** 2)) + 3, y],
    }
  }

  const p = boxes as Page
  p.width = base.width
  p.height = base.height
  // gaps are worked out only when a trace asks for them, so a missing element only affects traces that use it
  p.gap = {
    get leftSide() { return Math.max(12, p.content.left - SIDE_GAP) },
    get rightSide() { return Math.min(base.width - 12, p.content.right + SIDE_GAP) },
    get underCards() { return (p.collaborative.bottom + p.aboutSection.top) / 2 },
    get aboveFeatured() { return (p.whoIAm.bottom + p.featured.top) / 2 },
    get betweenColumns() { return (p.whoIAm.right + p.goals.left) / 2 },
  }
  return p
}

function drawAll(board: HTMLElement) {
  const page = measurePage(board)
  const drawn: Drawn[] = []
  for (const def of TRACES) {
    try {
      const t = def.draw(page)
      if (t.points.length < 2 || t.points.flat().some((n) => !Number.isFinite(n))) throw new Error('bad position')
      drawn.push({ name: def.name, points: t.points, vias: t.vias, length: pathLength(t.points), startDelay: def.startDelay, every: def.every })
    } catch {
      console.warn(`PCB trace skipped: "${def.name}" (an element it uses wasn't found)`)
    }
  }
  return { width: page.width, height: page.height, drawn }
}

/* Drop <PcbTraces /> as the first child of the element it should cover. */
export default function PcbTraces() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [layout, setLayout] = useState<{ width: number; height: number; drawn: Drawn[] }>({ width: 0, height: 0, drawn: [] })

  /* Measure now, and again whenever the page changes size or fonts/images finish loading. */
  useLayoutEffect(() => {
    const board = svgRef.current?.parentElement
    if (!board) return
    if (getComputedStyle(board).position === 'static') board.style.position = 'relative' // keeps the traces lined up
    let frame = 0
    const redraw = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setLayout(drawAll(board)))
    }
    redraw()
    const ro = new ResizeObserver(redraw)
    ro.observe(board)
    window.addEventListener('resize', redraw)
    document.fonts?.ready.then(redraw)
    const imgs = board.querySelectorAll('img')
    imgs.forEach((img) => img.addEventListener('load', redraw))
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('resize', redraw)
      imgs.forEach((img) => img.removeEventListener('load', redraw))
    }
  }, [])

  /* Run the gold pulses, and flash each via as a pulse reaches it. */
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const anims: Animation[] = []
    layout.drawn.forEach((t, i) => {
      const travel = (t.length + PULSE_LENGTH) / PULSE_SPEED
      const period = Math.max(t.every, travel + 0.4)
      const timing = { duration: period * 1000, delay: t.startDelay * 1000, iterations: Infinity }
      svg.querySelectorAll<SVGPathElement>(`[data-pulse="${i}"]`).forEach((el) => {
        el.style.strokeDasharray = `${PULSE_LENGTH} ${t.length + PULSE_LENGTH * 2}`
        el.style.opacity = '1'
        anims.push(
          el.animate(
            [
              { strokeDashoffset: PULSE_LENGTH + 12, offset: 0 },
              { strokeDashoffset: -t.length - 12, offset: travel / period },
              { strokeDashoffset: -t.length - 12, offset: 1 },
            ],
            { ...timing, fill: 'backwards' },
          ),
        )
      })
      t.vias.forEach((v, j) => {
        const glow = svg.querySelector(`[data-glow="${i}-${j}"]`)
        if (!glow) return
        const hit = Math.min(0.99, (v.distance + PULSE_LENGTH / 2) / PULSE_SPEED / period)
        const a = Math.max(0, hit - 0.06)
        const b = Math.min(1, hit + 0.16)
        anims.push(
          glow.animate(
            [
              { opacity: 0, offset: 0 },
              { opacity: 0, offset: a },
              { opacity: 1, offset: hit },
              { opacity: 0, offset: b },
              { opacity: 0, offset: 1 },
            ],
            timing,
          ),
        )
      })
    })
    return () => anims.forEach((a) => a.cancel())
  }, [layout])

  const { width, height, drawn } = layout
  return (
    <svg ref={svgRef} className="pcb-traces" width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      <g className="pcb-copper">
        {drawn.map((t, i) => <path key={i} d={toSvgPath(t.points)} />)}
      </g>
      <g className="pcb-pulse-glow">
        {drawn.map((t, i) => <path key={i} data-pulse={i} d={toSvgPath(t.points)} />)}
      </g>
      <g className="pcb-pulses">
        {drawn.map((t, i) => <path key={i} data-pulse={i} d={toSvgPath(t.points)} />)}
      </g>
      <g className="pcb-vias">
        {drawn.flatMap((t, i) =>
          t.vias.map((v, j) => (
            <g key={`${i}-${j}`}>
              <circle className="via-ring" cx={v.at[0]} cy={v.at[1]} r={VIA_SIZE} />
              <circle className="via-glow" data-glow={`${i}-${j}`} cx={v.at[0]} cy={v.at[1]} r={VIA_SIZE} />
            </g>
          )),
        )}
      </g>
    </svg>
  )
}
