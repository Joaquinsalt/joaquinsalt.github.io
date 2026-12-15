import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import Home from './pages/Home.tsx'
import Section from './pages/Section.tsx'
import Project from './pages/Project.tsx'
import Resume from './pages/Resume.tsx'
import Contact from './pages/Contact.tsx'
import { sections } from './data/sections.ts'
import { allProjects } from './data/projectData.ts'

const Placeholder = ({ title }: { title: string }) => (
  <main className="page"><h1>{title}</h1><p>Coming soon.</p></main>
)

/* Pages that aren't built yet */
const pages = [
  ['about', 'About Me and Goals'],
  ['activities', 'Activities, Leadership and Service'],
]

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        {/* list pages: /research, /experience, /hunch, /projects */}
        {sections.map((s) => (
          <Route key={s.path} path={s.path} element={<Section section={s} />} />
        ))}
        {/* one page per item, e.g. /research/vla-3d-printing */}
        {allProjects.map((p) => (
          <Route key={p.path} path={p.path} element={<Project project={p} />} />
        ))}
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        {pages.map(([path, title]) => (
          <Route key={path} path={`/${path}`} element={<Placeholder title={title} />} />
        ))}
      </Routes>
    </>
  )
}
