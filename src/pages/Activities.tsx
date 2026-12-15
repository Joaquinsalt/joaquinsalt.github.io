import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import ToFill from '../components/ToFill.tsx'
import { PAGE_ELEMENTS, PAGE_TRACES } from '../traces/pageTraces.ts'
import { activitiesIntro, leadership, service } from '../data/activitiesData.ts'
import type { Activity } from '../data/activitiesData.ts'
import { allHobbies } from '../data/hobbyData.ts'

/* Activities, Leadership and Service. The words are in src/data/activitiesData.ts. */

function List({ items }: { items: Activity[] }) {
  return (
    <div className="section-list">
      {items.map((a) => (
        <div key={a.name} className="chip card info-card">
          <p className="label">{a.role}</p>
          <h3>{a.name}</h3>
          <p className="chip-meta small">{a.when}</p>
          <ToFill text={a.shows} className="small" />
          {a.link && <Link to={a.link.to} className="info-link">See {a.link.label} →</Link>}
        </div>
      ))}
    </div>
  )
}

export default function Activities() {
  return (
    <div className="board">
      <PcbTraces elements={PAGE_ELEMENTS} traces={PAGE_TRACES} />
      <main className="project">
        <Link to="/" className="back">← Home</Link>

        <header className="section-head">
          <p className="label">Activities</p>
          <h1>Activities, leadership and service</h1>
          <p className="subtitle">{activitiesIntro}</p>
        </header>

        <section>
          <h2 className="label">Leadership</h2>
          <List items={leadership} />
        </section>

        {/* Interest pages: one file each in src/hobbies/ */}
        <section>
          <h2 className="label">Interests</h2>
          <div className="section-list">
            {allHobbies.map((h) => (
              <Link key={h.path} to={h.path} className="chip card info-card">
                <p className="label">{h.when}</p>
                <h3>{h.title}</h3>
                <p className="small">{h.summary}</p>
                <span className="info-link">Open →</span>
              </Link>
            ))}
          </div>
        </section>

        {/* <section>
          <h2 className="label">Clubs and activities</h2>
          <List items={clubs} />
          <p className="small note">{clubsNote}</p>
        </section> */}

        {service.length > 0 && (
          <section>
            <h2 className="label">Service</h2>
            <List items={service} />
          </section>
        )}
      </main>
    </div>
  )
}
