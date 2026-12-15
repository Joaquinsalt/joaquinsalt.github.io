import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import { PAGE_ELEMENTS, PAGE_TRACES } from '../traces/pageTraces.ts'
import { allProjects } from '../data/projectData.ts'
import type { ProjectPage } from '../data/projectData.ts'

/* Skills, each linked to the projects that show it.
   Built automatically from the "skills" line in every project file, so it never needs editing. */

const bySkill = new Map<string, ProjectPage[]>()
for (const p of allProjects) {
  for (const s of p.skills) bySkill.set(s, [...(bySkill.get(s) ?? []), p])
}
const skills = [...bySkill.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))

export default function Skills() {
  return (
    <div className="board">
      <PcbTraces elements={PAGE_ELEMENTS} traces={PAGE_TRACES} />
      <main className="project">
        <Link to="/projects" className="back">← Projects</Link>

        <header className="section-head">
          <p className="label">Technical skills</p>
          <h1>Skills and evidence</h1>
          <p className="subtitle">Each skill links to the work where I used it.</p>
        </header>

        <section>
          <div className="skill-grid">
            {skills.map(([skill, projects]) => (
              <div key={skill} className="card skill-card">
                <h3>{skill}</h3>
                <ul>
                  {projects.map((p) => (
                    <li key={p.path}>
                      <Link to={p.path}>{p.code} · {p.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
