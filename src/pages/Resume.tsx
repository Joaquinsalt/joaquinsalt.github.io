import { useState } from 'react'
import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import PdfViewer from '../components/PdfViewer.tsx'
import { PAGE_ELEMENTS, PAGE_TRACES } from '../traces/pageTraces.ts'
import { documents, resumeIntro, credentials } from '../data/resumeData.ts'

/* Resume page. Which documents show is set in src/data/resumeData.ts. */

export default function Resume() {
  const [current, setCurrent] = useState(0)
  const doc = documents[current]
  const url = `${import.meta.env.BASE_URL}documents/${doc?.file ?? ''}`

  return (
    <div className="board">
      <PcbTraces elements={PAGE_ELEMENTS} traces={PAGE_TRACES} />
      <main className="project">
        <Link to="/" className="back">← Home</Link>

        <header className="section-head">
          <p className="label">Resume</p>
          <h1>Resume and credentials</h1>
          <p className="subtitle">{resumeIntro}</p>
        </header>

        <section className="doc-section">
          {documents.length > 1 && (
            <div className="doc-tabs" role="tablist" aria-label="Documents">
              {documents.map((d, i) => (
                <button
                  key={d.file}
                  role="tab"
                  aria-selected={i === current}
                  className={i === current ? 'doc-tab active' : 'doc-tab'}
                  onClick={() => setCurrent(i)}
                >
                  {d.title}
                </button>
              ))}
            </div>
          )}

          {doc ? <PdfViewer key={doc.file} url={url} title={doc.title} /> : <p>No documents yet.</p>}
          {doc?.updated && <p className="doc-updated small">Last updated {doc.updated}</p>}
        </section>

        {credentials.length > 0 && (
          <section>
            <h2 className="label">Credentials</h2>
            <div className="info-grid">
              {credentials.map((c) => (
                <div key={c.title} className="card info-card">
                  <p className="label small-label">{c.kind} · {c.when}</p>
                  <h3>{c.title}</h3>
                  {c.detail && <p className="small">{c.detail}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
