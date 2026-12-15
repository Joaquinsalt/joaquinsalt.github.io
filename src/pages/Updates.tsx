import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import { PAGE_ELEMENTS, PAGE_TRACES } from '../traces/pageTraces.ts'
import { updates } from '../data/updatesData.ts'

/* Update log. Entries are in src/data/updatesData.ts (newest first). */

export default function Updates() {
  return (
    <div className="board">
      <PcbTraces elements={PAGE_ELEMENTS} traces={PAGE_TRACES} />
      <main className="project">
        <Link to="/" className="back">← Home</Link>

        <header className="section-head">
          <p className="label">Update log</p>
          <h1>Portfolio updates</h1>
          <p className="subtitle">What changed after each milestone, and what I’m doing next.</p>
        </header>

        <section>
          <ol className="journey updates">
            {updates.map((u) => (
              <li key={u.date + u.milestone}>
                <span className="tl-via" aria-hidden="true" />
                <p className="label small-label">{u.date}</p>
                <h3>{u.milestone}</h3>
                <dl className="update-rows">
                  <div><dt>Pages changed</dt><dd>{u.pages}</dd></div>
                  <div><dt>Evidence added</dt><dd>{u.evidence}</dd></div>
                  <div><dt>Feedback applied</dt><dd>{u.feedback}</dd></div>
                  <div><dt>Next action</dt><dd>{u.next}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  )
}
