import { Link } from 'react-router-dom'
import PcbTraces from '../components/pcbTraces.tsx'
import StatusPill from '../components/StatusPill.tsx'
import ToFill from '../components/ToFill.tsx'
import { PROJECT_ELEMENTS, PROJECT_TRACES } from '../traces/projectTraces.ts'
import { groupsOf, sectionOf } from '../data/sections.ts'
import type { Photo, ProjectPage } from '../data/projectData.ts'

/* One template for every project page (UTRGV research, NASA HUNCH, AR Sandbox).
   The words for each page are in that project's own file in src/projects/. */

/* A photo, or a placeholder box that says what photo should go there. */
function PhotoBox({ photo, big = false }: { photo: Photo; big?: boolean }) {
  return (
    <figure className={big ? 'photo-box big' : 'photo-box'}>
      {photo.src ? (
        <img src={photo.src} alt={photo.shows} style={{ objectFit: photo.fit ?? 'cover', objectPosition: photo.focus ?? 'center' }} />
      ) : (
        <div className="placeholder" role="img" aria-label={photo.shows}>
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h3l2-2h6l2 2h3v12H4z M12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7" />
          </svg>
          <span>{photo.shows}</span>
        </div>
      )}
      <figcaption>
        {photo.caption}
        {photo.credit && <span className="credit"> Photo: {photo.credit}</span>}
      </figcaption>
    </figure>
  )
}

export default function Project({ project: p }: { project: ProjectPage }) {
  const Extra = p.Extra
  // the list this page belongs to, and the next item in that list
  const section = sectionOf(p)
  const siblings = section ? groupsOf(section).flatMap((g) => g.items) : []
  const next = siblings.length > 1 ? siblings[(siblings.indexOf(p) + 1) % siblings.length] : null

  return (
    <div className="board">
      <PcbTraces elements={PROJECT_ELEMENTS} traces={PROJECT_TRACES} />
      <main className="project">
        <Link to={section?.path ?? '/'} className="back">← {section?.label ?? 'Home'}</Link>

        {/* Title, one-line summary, and the key facts */}
        <header className="proj-head">
          <div>
            <p className="label">{p.code} * {p.label}</p>
            <h1>{p.title}</h1>
            <p className="subtitle">{p.subtitle}</p>
            <StatusPill status={p.status} />
          </div>
          <aside className="card glance">
            <h2 className="label">At a glance</h2>
            <dl>
              {p.facts.map((f) => (
                <div key={f.label}>
                  <dt className="label small-label">{f.label}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </header>

        {p.mainPhoto && (
          <section className="proj-main">
            <PhotoBox photo={p.mainPhoto} big />
          </section>
        )}

        <section className="proj-overview">
          <div>
            <h2 className="label">Overview</h2>
            <p className="overview">{p.overview}</p>
          </div>
          <div>
            <h2 className="label">Skills used</h2>
            <div className="card skills">
              {p.skills.map((s) => <span key={s} className="pill">{s}</span>)}
            </div>
          </div>
        </section>

        {/* Research: why it matters, the question, and how */}
        {(p.purpose || p.question) && (
          <section className="proj-two">
            {p.purpose && (
              <div>
                <h2 className="label">Why it matters</h2>
                <ToFill text={p.purpose} className="overview" />
              </div>
            )}
            {p.question && (
              <div>
                <h2 className="label">Research question</h2>
                <div className="card question"><ToFill text={p.question} /></div>
              </div>
            )}
          </section>
        )}

        {p.methods && (
          <section>
            <h2 className="label">Methods and tools</h2>
            <dl className="card parts">
              {p.methods.map((f) => (
                <div key={f.label}>
                  <dt className="label small-label">{f.label}</dt>
                  <dd><ToFill text={f.text} as="span" /></dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* NASA HUNCH: who it's for and the limits */}
        {p.challenge && (
          <section>
            <h2 className="label">The challenge</h2>
            <p className="overview"><strong>Users:</strong> {p.challenge.users}</p>
            <div className="constraints">
              {p.challenge.constraints.map((c) => (
                <div key={c.title} className="card">
                  <h3>{c.title}</h3>
                  <p className="small">{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {p.items.length > 0 && (
        <section>
          <h2 className="label">What I did</h2>
          <div className="proj-chips">
            {p.items.map((item) => (
              <div key={item.title} className="chip card">
                <h3>{item.title}</h3>
                <p className="small">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* the project's own custom section, if its file has one */}
        {Extra && <Extra />}

        {p.parts && (
          <section>
            <h2 className="label">{p.partsLabel ?? 'Parts'}</h2>
            <dl className="card parts">
              {p.parts.map((f) => (
                <div key={f.label}>
                  <dt className="label small-label">{f.label}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Goals vs. what's actually done, kept apart */}
        {p.results && (
          <section className="proj-two">
            <div>
              <h2 className="label">What we’re aiming for</h2>
              <ul className="card result-list">
                {p.results.expected.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="label">Done so far</h2>
              <ul className="card result-list done">
                {p.results.sofar.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </section>
        )}

        {p.feedback && (
          <section>
            <h2 className="label">Feedback and revisions</h2>
            <div className="feedback-list">
              {p.feedback.map((f, i) => (
                <div key={i} className="card feedback">
                  <p className="label small-label">From</p>
                  <ToFill text={f.from} />
                  <p className="label small-label">What they said</p>
                  <ToFill text={f.said} />
                  <p className="label small-label">What I changed</p>
                  <ToFill text={f.changed} />
                </div>
              ))}
            </div>
          </section>
        )}

        {p.timeline.length > 0 && (
        <section>
          <h2 className="label">Timeline</h2>
          <ol className="timeline" style={{ gridTemplateColumns: `repeat(${p.timeline.length}, minmax(0, 1fr))` }}>
            {p.timeline.map((m) => (
              <li key={m.when + m.what} className={m.done ? 'done' : 'planned'}>
                <span className="tl-via" aria-hidden="true" />
                <p className="label small-label">{m.when}</p>
                <p className="small">{m.what}</p>
                {!m.done && <span className="pill">planned</span>}
              </li>
            ))}
          </ol>
        </section>
        )}

        {p.photos.length > 0 && (
        <section>
          <h2 className="label">Photos</h2>
          <div className="gallery">
            {p.photos.map((photo) => <PhotoBox key={photo.shows} photo={photo} />)}
          </div>
        </section>
        )}

        {/* Every page ends with what I learned and what's next */}
        <section className="proj-two reflect">
          <div>
            <h2 className="label">What I learned</h2>
            <ToFill text={p.reflection} className="overview" />
          </div>
          <div>
            <h2 className="label">Next step</h2>
            <div className="card next-step"><ToFill text={p.nextStep} /></div>
          </div>
        </section>

        {next && section && (
          <nav className="proj-next" aria-label={`Next in ${section.label}`}>
            <Link to={next.path} className="chip card">
              <p className="label">Next in {section.label} →</p>
              <h3>{next.code} * {next.title}</h3>
              <p className="small">{next.subtitle}</p>
            </Link>
          </nav>
        )}
      </main>
    </div>
  )
}
