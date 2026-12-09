/* ==========================================================================
   PCB TRACE ENGINE
   The "pen" that draws traces, and the code that measures the page.
   You don't need to edit this file. The traces themselves live in:
     src/traces/homeTraces.ts      (home page)
     src/traces/projectTraces.ts   (UTRGV, HUNCH and AR Sandbox pages)
   ========================================================================== */

export const BEND = 16 // size of the 45° corners (px)
export const SIDE_GAP = 36 // how far outside the main column the side traces run (px)

export type Pt = [number, number]
type Dir = 'up' | 'down' | 'left' | 'right'
export type Via = { at: Pt; distance: number }

/* Where something is on the page. All numbers are pixels. */
export type Box = {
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

/* name: [CSS selector, which match on the page (0 = first, 1 = second...)] */
export type Elements = Record<string, readonly [string, number]>

export type Page<E extends Elements> = Record<keyof E, Box> & { width: number; height: number }

export type TraceDef<E extends Elements> = {
  name: string
  startDelay: number // seconds before its first pulse
  every: number // seconds between pulses
  draw: (p: Page<E>) => Trace
}

export type Drawn = { name: string; points: Pt[]; vias: Via[]; length: number; startDelay: number; every: number }

const STEP: Record<Dir, Pt> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])
export const pathLength = (pts: Pt[]) => pts.reduce((sum, pt, i) => (i ? sum + dist(pts[i - 1], pt) : 0), 0)
export const toSvgPath = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')

/* The pen that draws one trace. Each move adds to the line; corners get a 45° bend. */
export class Trace {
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

/* Start a trace: trace(x, y) or trace([x, y]) */
export function trace(x: number | Pt, y?: number) {
  return new Trace(Array.isArray(x) ? x : [x, y ?? NaN])
}

/* Measure every element in the list, relative to the area the traces cover. */
function measurePage<E extends Elements>(board: HTMLElement, elements: E): Page<E> {
  const base = board.getBoundingClientRect()
  const boxes: Partial<Record<keyof E, Box>> = {}

  for (const key of Object.keys(elements) as (keyof E)[]) {
    const [selector, index] = elements[key]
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

  return { ...(boxes as Record<keyof E, Box>), width: base.width, height: base.height }
}

const warned = new Set<string>() // so each warning only shows once

/* Draw every trace in the list. A trace that fails (missing element) is skipped with a console warning. */
export function drawAll<E extends Elements>(board: HTMLElement, elements: E, traces: TraceDef<E>[]) {
  const page = measurePage(board, elements)
  const drawn: Drawn[] = []
  for (const def of traces) {
    try {
      const t = def.draw(page)
      if (t.points.length < 2 || t.points.flat().some((n) => !Number.isFinite(n))) throw new Error('bad position')
      drawn.push({ name: def.name, points: t.points, vias: t.vias, length: pathLength(t.points), startDelay: def.startDelay, every: def.every })
    } catch {
      if (!warned.has(def.name)) console.warn(`PCB trace skipped: "${def.name}" (an element it uses isn't on this page)`)
      warned.add(def.name)
    }
  }
  return { width: page.width, height: page.height, drawn }
}
