import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { drawAll, toSvgPath } from '../traces/pcb.ts'
import type { Drawn, Elements, TraceDef } from '../traces/pcb.ts'

/* ==========================================================================
   Draws PCB traces behind a page, with gold pulses and glowing vias.

   Use it as the first child of the element it should cover:
     <PcbTraces elements={HOME_ELEMENTS} traces={HOME_TRACES} />

   The traces themselves are in src/traces/ (homeTraces.ts, projectTraces.ts).
   You shouldn't need to edit this file.
   ========================================================================== */

const PULSE_SPEED = 240 // how fast the gold pulse moves (px per second)
const PULSE_LENGTH = 34 // length of the gold pulse (px)
const VIA_SIZE = 6 // radius of a via ring (px)

type Props<E extends Elements> = { elements: E; traces: TraceDef<E>[] }

export default function PcbTraces<E extends Elements>({ elements, traces }: Props<E>) {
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
      frame = requestAnimationFrame(() => setLayout(drawAll(board, elements, traces)))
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
  }, [elements, traces])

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
