import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import Home from './pages/Home.tsx'
import Section from './pages/Section.tsx'
import Project from './pages/Project.tsx'
import Resume from './pages/Resume.tsx'
import Contact from './pages/Contact.tsx'
import About from './pages/About.tsx'
import Activities from './pages/Activities.tsx'
import Hobby from './pages/Hobby.tsx'
import Skills from './pages/Skills.tsx'
import Updates from './pages/Updates.tsx'
import Footer from './components/Footer.tsx'
import { sections } from './data/sections.ts'
import { allProjects } from './data/projectData.ts'
import { allHobbies } from './data/hobbyData.ts'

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
        <Route path="/about" element={<About />} />
        <Route path="/activities" element={<Activities />} />
        {/* one page per interest, e.g. /activities/chess */}
        {allHobbies.map((h) => (
          <Route key={h.path} path={h.path} element={<Hobby hobby={h} />} />
        ))}
        <Route path="/skills" element={<Skills />} />
        <Route path="/updates" element={<Updates />} />
      </Routes>
      <Footer />
    </>
  )
}
