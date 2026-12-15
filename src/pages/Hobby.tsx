import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import ToFill from '../components/ToFill.tsx'
import PhotoBox from '../components/PhotoBox.tsx'
import { PROJECT_ELEMENTS, PROJECT_TRACES } from '../traces/projectTraces.ts'
import { allHobbies } from '../data/hobbyData.ts'
import type { HobbyPage } from '../data/hobbyData.ts'

/* One template for every interest page (archery, reading, gaming, exercise).
   The words are in that interest's own file in src/hobbies/.
   It uses the same layout and traces as the project pages. */

export default function Hobby({ hobby: h }: { hobby: HobbyPage }) {
  const next = allHobbies.length > 1 ? allHobbies[(allHobbies.indexOf(h) + 1) % allHobbies.length] : null

  return (
    <div className="board">
      <PcbTraces elements={PROJECT_ELEMENTS} traces={PROJECT_TRACES} />
      <main className="project">
        <Link to="/activities" className="back">← Activities</Link>

        <header className="proj-head">
          <div>
            <p className="label">Interest · {h.when}</p>
            <h1>{h.title}</h1>
            <p className="subtitle">{h.summary}</p>
          </div>
          <aside className="card glance">
            <h2 className="label">At a glance</h2>
            <dl>
              {h.facts.map((f) => (
                <div key={f.label}>
                  <dt className="label small-label">{f.label}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </header>

        {h.mainPhoto && (
          <section className="proj-main">
            <PhotoBox photo={h.mainPhoto} big />
          </section>
        )}

        <section className="proj-overview">
          <div>
            <h2 className="label">Overview</h2>
            <ToFill text={h.overview} className="overview" />
          </div>
          {h.favorites && h.favorites.length > 0 && (
            <div>
              <h2 className="label">{h.favoritesLabel ?? 'Favorites'}</h2>
              <div className="card skills">
                {h.favorites.map((f) => <span key={f} className="pill">{f}</span>)}
              </div>
            </div>
          )}
        </section>

        {h.items.length > 0 && (
          <section>
            <h2 className="label">What I do</h2>
            <div className="proj-chips">
              {h.items.map((item) => (
                <div key={item.title} className="chip card">
                  <h3>{item.title}</h3>
                  <ToFill text={item.text} className="small" />
                </div>
              ))}
            </div>
          </section>
        )}

        {h.photos.length > 0 && (
          <section>
            <h2 className="label">Photos</h2>
            <div className="gallery">
              {h.photos.map((photo) => <PhotoBox key={photo.shows} photo={photo} />)}
            </div>
          </section>
        )}

        <section className={h.next ? 'proj-two reflect' : undefined}>
          <div>
            <h2 className="label">What it gives me</h2>
            <ToFill text={h.reflection} className="overview" />
          </div>
          {h.next && (
            <div>
              <h2 className="label">What’s next</h2>
              <div className="card next-step"><ToFill text={h.next} /></div>
            </div>
          )}
        </section>

        {next && (
          <nav className="proj-next" aria-label="Next interest">
            <Link to={next.path} className="chip card">
              <p className="label">Next interest →</p>
              <h3>{next.title}</h3>
              <p className="small">{next.summary}</p>
            </Link>
          </nav>
        )}
      </main>
    </div>
  )
}
