import { skillCards } from '../data/skillsData.ts'
import '../styles/skills.css'

/* Skills page. It only draws what's in src/data/skillsData.ts,
   so add or remove skills there, not here. The look is in src/styles/skills.css. */

export default function Skills() {
  return (
    <main className="skills-page">
      <header>
        <p className="label">Technical skills</p>
        <h1>Skills</h1>
      </header>

      {/* gold pulse running along a trace, with a via at each end (decoration only) */}
      <div className="skills-trace" aria-hidden="true">
        <span />
        {/* the two vias (their glow is in styles/via-glow.css) */}
        <i className="skills-via left" />
        <i className="skills-via right" />
      </div>

      {/* one card for every entry in skillCards */}
      <div className="skills-cards">
        {skillCards.map((card) => (
          <section key={card.title} className="skills-card">
            <h2>{card.title}</h2>
            {/* one block for every skill in that card */}
            <ul>
              {card.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
