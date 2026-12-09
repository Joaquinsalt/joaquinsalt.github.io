import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import StatusPill from '../components/StatusPill.tsx'
import { SECTION_ELEMENTS, SECTION_TRACES } from '../traces/sectionTraces.ts'
import { groupsOf } from '../data/sections.ts'
import type { Section as SectionData } from '../data/sections.ts'

/* A list page (Research, Experience, NASA HUNCH, Projects).
   Each item is a chip; clicking it opens that item's own page.
   Projects pick their list in their own file (src/projects/), with their "lists" line. */

export default function Section({ section }: { section: SectionData }) {
  return (
    <div className="board">
      <PcbTraces elements={SECTION_ELEMENTS} traces={SECTION_TRACES} />
      <main className="project">
        <Link to="/" className="back">← Home</Link>

        <header className="section-head">
          <p className="label">{section.label}</p>
          <h1>{section.title}</h1>
          <p className="subtitle">{section.intro}</p>
        </header>

        {groupsOf(section).map((group, i) => (
          <section key={group.title ?? i}>
            {group.title && <h2 className="label">{group.title}</h2>}
            <div className="section-list">
              {group.items.map((item) => (
                <Link key={item.path} to={item.path} className="chip card">
                  <p className="label">{item.code} * {item.label}</p>
                  <h3>{item.title}</h3>
                  <div className="chip-meta">
                    <StatusPill status={item.status} />
                    <span className="small">{item.dates}</span>
                  </div>
                  <p className="small">{item.subtitle}</p>
                  <span className="open">Open →</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}
