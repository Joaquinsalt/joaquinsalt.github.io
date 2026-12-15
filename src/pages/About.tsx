import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import ToFill from '../components/ToFill.tsx'
import { PAGE_ELEMENTS, PAGE_TRACES } from '../traces/pageTraces.ts'
import {
  aboutIntro, interests, strengths, values, journey, shortTermGoals, longTermGoals,
} from '../data/aboutData.ts'
import type { AboutCard } from '../data/aboutData.ts'

/* About Me and Goals. The words are in src/data/aboutData.ts. */

function Cards({ cards, chips = false }: { cards: AboutCard[]; chips?: boolean }) {
  return (
    <div className={chips ? 'section-list' : 'info-grid'}>
      {cards.map((c) => (
        <div key={c.title} className={chips ? 'chip card info-card' : 'card info-card'}>
          {c.title.startsWith('TODO') ? null : <h3>{c.title}</h3>}
          <ToFill text={c.text} className="small" />
          {c.link && <Link to={c.link.to} className="info-link">See {c.link.label} →</Link>}
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <div className="board">
      <PcbTraces elements={PAGE_ELEMENTS} traces={PAGE_TRACES} />
      <main className="project">
        <Link to="/" className="back">← Home</Link>

        <header className="section-head">
          <p className="label">About me</p>
          <h1>About me and goals</h1>
          <p className="subtitle">{aboutIntro}</p>
        </header>

        <section>
          <h2 className="label">Strengths</h2>
          <Cards cards={strengths} chips />
        </section>

        <section>
          <h2 className="label">Interests</h2>
          <Cards cards={interests} />
        </section>

        <section>
          <h2 className="label">What I value</h2>
          <Cards cards={values} />
        </section>

        <section>
          <h2 className="label">My educational journey</h2>
          <ol className="journey">
            {journey.map((j) => (
              <li key={j.when + j.where}>
                <span className="tl-via" aria-hidden="true" />
                <p className="label small-label">{j.when}</p>
                <h3>{j.where}</h3>
                <p className="small">{j.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="proj-two">
          <div>
            <h2 className="label">Short-term goals</h2>
            <ul className="card result-list">
              {shortTermGoals.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="label">Long-term goals</h2>
            <ul className="card result-list">
              {longTermGoals.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </div>
        </section>

        <section>
          <Link to="/skills" className="chip card contact-resume">
            <p className="label">Skills →</p>
            <p className="small">Every skill, linked to the projects that show it.</p>
          </Link>
        </section>
      </main>
    </div>
  )
}
