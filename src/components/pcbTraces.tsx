import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/*
  PCB background for the home page.

  It measures where the photo, cards and chips are, then routes traces
  between them (45° bends like a real board), so the traces plug into the
  gold pins on the Featured work chips. Gold pulses run along each trace and
  each via lights up as a pulse passes it.

  Hidden under 900px wide; the mobile layout keeps its own single trace.
*/

type Pt = [number, number]
type Trace = {
  id: string
  pts: Pt[]
  vias: number[] // indexes into pts that get a via ring
  delay: number // seconds before the first pulse
  period: number // seconds between pulses
}

const SPEED = 240 // px per second
const PULSE = 34 // pulse length in px
const BEND = 16 // size of the 45° chamfer

const segLen = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1])
const lengthTo = (pts: Pt[], i: number) => {
  let d = 0
  for (let k = 1; k <= i; k++) d += segLen(pts[k - 1], pts[k])
  return d
}
const toD = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')

function rel(el: Element | null, base: DOMRect) {
  if (!el) return null
  const r = el.getBoundingClientRect()
  return { left: r.left - base.left, right: r.right - base.left, top: r.top - base.top, bottom: r.bottom - base.top, width: r.width, height: r.height }
}

/* Centre of each of the 4 pins drawn by .chip::before / ::after in index.css */
const pinYs = (c: { top: number; height: number }) =>
  [0, 1, 2, 3].map((k) => c.top + 18 + ((k + 0.5) * (c.height - 36)) / 4)

function buildTraces(board: HTMLElement): { w: number; h: number; traces: Trace[] } {
  const base = board.getBoundingClientRect()
  const w = base.width
  const h = base.height
  const q = (s: string) => rel(board.querySelector(s), base)
  const hero = q('.hero')
  const photo = q('.photo')
  const goals = q('.goals')
  const cards = [...board.querySelectorAll('.word-card')].map((e) => rel(e, base)!)
  const chips = [...board.querySelectorAll('.chip')].map((e) => rel(e, base)!)
  if (!hero || chips.length < 3) return { w, h, traces: [] }

  const traces: Trace[] = []
  const add = (id: string, pts: Pt[], vias: number[] = [], delay = 0, period = 5) =>
    traces.push({ id, pts, vias, delay, period })

  const [c0, , c2] = chips

  /* Photo -> "Curious" card -> goals card, through the gaps between sections.
     The pulses are chained so one spark runs the whole way down. */
  const card3 = cards[2]
  if (photo && card3 && goals) {
    const sx = photo.left + photo.width / 2
    if (sx > card3.left + 20 && sx < card3.right - 20 && sx > goals.left + 20 && sx < goals.right - 20) {
      let t = 0.6
      const seg = (id: string, pts: Pt[]) => {
        add(id, pts, [], t, 6)
        t += lengthTo(pts, pts.length - 1) / SPEED
      }
      seg('s0', [[sx, photo.bottom - 2], [sx, card3.top]])
      seg('s1', [[sx, card3.bottom], [sx, goals.top]])
    }

    /* Two short traces out of the bottom of the goals card, each ending in a via. */
    const gy = goals.bottom
    const xa = goals.left + goals.width * 0.2
    const xb = goals.right - goals.width * 0.2
    add('g0', [[xa, gy], [xa, gy + 22], [xa - BEND, gy + 22 + BEND], [xa - BEND, gy + 52]], [3], 2.4, 5.2)
    add('g1', [[xb, gy], [xb, gy + 22], [xb + BEND, gy + 22 + BEND], [xb + BEND, gy + 52]], [3], 3.4, 5.6)
  }

  /* Hero: traces leave the left side of the photo ring and run into the
     open space beside the name, subtitle and buttons, each ending in a via. */
  if (photo) {
    const textRight = (sel: string) => {
      const el = board.querySelector(sel)
      if (!el) return null
      const range = document.createRange()
      range.selectNodeContents(el)
      const r = range.getBoundingClientRect()
      return { right: r.right - base.left, mid: (r.top + r.bottom) / 2 - base.top }
    }
    const pcx = photo.left + photo.width / 2
    const pcy = photo.top + photo.height / 2
    const pr = photo.width / 2
    const ringX = (y: number) => pcx - Math.sqrt(Math.max(0, pr * pr - (y - pcy) ** 2)) + 3
    const lines = [
      { t: textRight('.hero h1'), gap: 44, dir: 1 },
      { t: textRight('.hero .subtitle'), gap: 40, dir: -1 },
      { t: textRight('.hero .buttons'), gap: 170, dir: -1 },
    ]
    lines.forEach(({ t, gap, dir }, i) => {
      if (!t) return
      const yEnd = t.mid
      const yStart = yEnd + BEND * dir // one 45° step between the ring and the via
      if (Math.abs(yStart - pcy) > pr * 0.88) return
      const x0 = ringX(yStart)
      const xv = t.right + gap
      const xj = xv + (x0 - xv) * 0.45
      if (x0 - xv < 70) return
      add(`h${i}`, [[x0, yStart], [xj + BEND, yStart], [xj, yEnd], [xv, yEnd]], [3], 1.4 + i * 1.1, 5 + i * 0.6)
    })
  }

  /* One continuous trace through the gaps around the "Who I am" section:
     down the left side, along the gap under the cards, down between the two
     columns, then left along the gap above Featured work and into chip U1's
     top pin. A second, separate trace runs from chip U3's top pin up the
     right side and into the bottom of the goals card. */
  const about = q('.about-goals')
  const overview = q('.overview')
  const featured = q('.featured')
  const cards1 = cards[0]
  if (about && overview && featured && goals && cards1) {
    const ys0 = pinYs(c0)[0]
    const L = hero.left
    const R = hero.right
    const side = L >= 60 && w - R >= 60
    const lx = L - 36
    const rx = R + 36
    const yt = (cards1.bottom + about.top) / 2 // gap under the word cards
    const yb = (overview.bottom + featured.top) / 2 // gap above Featured work
    const cx = (overview.right + goals.left) / 2 // gap between the two columns
    const gm = goals.left + goals.width / 2 // middle of the goals card
    const B = BEND

    const main: Pt[] = side
      ? [[lx, hero.top + hero.height * 0.45], [lx, yt - B], [lx + B, yt]]
      : [[cards1.left + 24, yt]]
    main.push([cx - B, yt], [cx, yt + B], [cx, yb - B], [cx - B, yb])
    if (side) {
      main.push([lx + B, yb], [lx, yb + B], [lx, ys0 - B], [lx + B, ys0], [c0.left - 9, ys0])
      add('m0', main, [0], 0.5, 9)
    } else {
      main.push([cards1.left + 24, yb])
      add('m0', main, [0, main.length - 1], 0.5, 9)
    }

    const right: Pt[] = side
      ? [[c2.right + 9, ys0], [rx - B, ys0], [rx, ys0 - B], [rx, yb + B], [rx - B, yb]]
      : [[goals.right - 10, yb]]
    right.push([gm + B, yb], [gm, yb - B], [gm, goals.bottom])
    add('m1', right, side ? [] : [0], 2.5, 7)

    /* Right side: a short trace out of the "Curious" card into a via. */
    if (side && card3) {
      const y = card3.top + card3.height / 2
      add('k0', [[card3.right, y], [rx - B, y], [rx, y + B], [rx, y + B + 18]], [3], 2.2, 5.4)
    }
  }

  /* The third pin on each outer chip runs a short way out to a via. */
  const ys = pinYs(c0)
  ;[2].forEach((k, i) => {
    const y = ys[k]
    const up = k === 1 ? -1 : 1
    const lx = c0.left - 9
    add(`pl${k}`, [[lx, y], [lx - 14, y], [lx - 14 - BEND, y + BEND * up]], [2], 1 + i * 1.3, 4.6)
    const rx = c2.right + 9
    add(`pr${k}`, [[rx, y], [rx + 14, y], [rx + 14 + BEND, y + BEND * up]], [2], 1.6 + i * 1.3, 4.8)
  })

  return { w, h, traces }
}

/* Drop it as the first child of the element it should cover (that element needs position: relative). */
export default function PcbTraces() {
  const [layout, setLayout] = useState<{ w: number; h: number; traces: Trace[] }>({ w: 0, h: 0, traces: [] })
  const svgRef = useRef<SVGSVGElement>(null)

  /* Measure now, and again whenever the page changes size or fonts/images finish loading. */
  useLayoutEffect(() => {
    const board = svgRef.current?.parentElement
    if (!board) return
    let frame = 0
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setLayout(buildTraces(board)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(board)
    document.fonts?.ready.then(measure)
    board.querySelectorAll('img').forEach((img) => img.addEventListener('load', measure))
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      board.querySelectorAll('img').forEach((img) => img.removeEventListener('load', measure))
    }
  }, [])

  /* Start the pulses and via flashes once the traces are drawn. */
  useEffect(() => {
    const svg = svgRef.current
    if (!svg || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const anims: Animation[] = []
    for (const t of layout.traces) {
      const len = lengthTo(t.pts, t.pts.length - 1)
      const travel = (len + PULSE) / SPEED
      const period = Math.max(t.period, travel + 0.4)
      const end = travel / period
      svg.querySelectorAll<SVGPathElement>(`[data-pulse="${t.id}"]`).forEach((p) => {
        p.style.strokeDasharray = `${PULSE} ${len + PULSE * 2}`
        p.style.opacity = '1'
        anims.push(
          p.animate(
            [
              { strokeDashoffset: PULSE + 12, offset: 0 },
              { strokeDashoffset: -len - 12, offset: end },
              { strokeDashoffset: -len - 12, offset: 1 },
            ],
            { duration: period * 1000, delay: t.delay * 1000, iterations: Infinity, fill: 'backwards' },
          ),
        )
      })
      t.vias.forEach((i) => {
        const glow = svg.querySelector<SVGCircleElement>(`[data-glow="${t.id}-${i}"]`)
        if (!glow) return
        const hit = (lengthTo(t.pts, i) + PULSE / 2) / SPEED / period
        const a = Math.max(0, hit - 0.06)
        const b = Math.min(1, hit + 0.16)
        anims.push(
          glow.animate(
            [
              { opacity: 0, offset: 0 },
              { opacity: 0, offset: a },
              { opacity: 1, offset: Math.min(hit, b) },
              { opacity: 0, offset: b },
              { opacity: 0, offset: 1 },
            ],
            { duration: period * 1000, delay: t.delay * 1000, iterations: Infinity },
          ),
        )
      })
    }
    return () => anims.forEach((a) => a.cancel())
  }, [layout])

  const { w, h, traces } = layout
  return (
    <svg ref={svgRef} className="pcb-traces" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <g className="pcb-copper">
        {traces.map((t) => <path key={t.id} d={toD(t.pts)} />)}
      </g>
      <g className="pcb-pulse-glow">
        {traces.map((t) => <path key={t.id} data-pulse={t.id} d={toD(t.pts)} />)}
      </g>
      <g className="pcb-pulses">
        {traces.map((t) => <path key={t.id} data-pulse={t.id} d={toD(t.pts)} />)}
      </g>
      <g className="pcb-vias">
        {traces.flatMap((t) =>
          t.vias.map((i) => {
            const [cx, cy] = t.pts[i]
            return (
              <g key={`${t.id}-${i}`}>
                <circle className="via-ring" cx={cx} cy={cy} r={6} />
                <circle className="via-glow" data-glow={`${t.id}-${i}`} cx={cx} cy={cy} r={6} />
              </g>
            )
          }),
        )}
      </g>
    </svg>
  )
}
