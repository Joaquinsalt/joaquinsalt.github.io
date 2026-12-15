import { useEffect, useRef, useState } from 'react'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

/* Shows every page of a PDF, one under the other, inside a scrollable frame.
   Uses PDF.js, so it works the same on phones (a plain embedded PDF doesn't scroll on most phones).
   PDF.js only loads on pages that use this viewer, so the rest of the site stays fast. */

type Status = 'loading' | 'ready' | 'error'

export default function PdfViewer({ url, title }: { url: string; title: string }) {
  const pagesRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<Status>('loading')
  const [pageCount, setPageCount] = useState(0)

  useEffect(() => {
    const holder = pagesRef.current
    if (!holder) return
    let cancelled = false
    let lastWidth = 0
    let timer = 0

    // load PDF.js only now, then open the document
    const loading = import('pdfjs-dist').then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = workerUrl
      return pdfjs.getDocument({ url })
    })
    const pdfjsReady = loading.then((task) => task.promise)

    // draw every page at the frame's current width (sharp on high-res screens too)
    const draw = async () => {
      const width = holder.clientWidth
      if (!width || width === lastWidth) return
      lastWidth = width
      try {
        const pdf = await pdfjsReady
        if (cancelled) return
        setPageCount(pdf.numPages)
        const canvases: HTMLCanvasElement[] = []
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n)
          const base = page.getViewport({ scale: 1 })
          const scale = width / base.width
          const ratio = Math.min(window.devicePixelRatio || 1, 2.5)
          const viewport = page.getViewport({ scale: scale * ratio })
          const canvas = document.createElement('canvas')
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)
          canvas.style.width = '100%'
          canvas.className = 'pdf-page'
          canvas.setAttribute('aria-label', `${title}, page ${n} of ${pdf.numPages}`)
          canvas.setAttribute('role', 'img')
          await page.render({ canvas, canvasContext: canvas.getContext('2d')!, viewport }).promise
          if (cancelled) return
          canvases.push(canvas)
        }
        holder.replaceChildren(...canvases)
        setStatus('ready')
      } catch (err) {
        if (cancelled) return
        console.error('PDF viewer:', err)
        setStatus('error')
      }
    }

    draw()
    // redraw when the frame changes width (window resized, phone rotated)
    const ro = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = window.setTimeout(draw, 250)
    })
    ro.observe(holder)
    return () => {
      cancelled = true
      clearTimeout(timer)
      ro.disconnect()
      loading.then((task) => task.destroy()).catch(() => {})
    }
  }, [url, title])

  return (
    <div className="pdf-viewer card">
      <div className="pdf-bar">
        <span className="label small-label">
          {title}
          {pageCount > 0 && ` · ${pageCount} page${pageCount > 1 ? 's' : ''}`}
        </span>
        <span className="pdf-actions">
          <a href={url} target="_blank" rel="noreferrer">Open full screen</a>
          <a href={url} download>Download PDF</a>
        </span>
      </div>
      <div className="pdf-scroll" tabIndex={0} aria-label={`${title}, scrollable`}>
        {status === 'loading' && <p className="pdf-msg">Loading {title.toLowerCase()}…</p>}
        {status === 'error' && (
          <p className="pdf-msg">
            This document couldn’t be shown here. <a href={url}>Open the PDF</a> instead.
          </p>
        )}
        <div ref={pagesRef} className="pdf-pages" />
      </div>
    </div>
  )
}
