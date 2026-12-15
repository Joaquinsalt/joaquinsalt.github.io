import { Link } from 'react-router-dom'

/* Small footer on every page, for the pages that aren't in the top menu. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <nav aria-label="More pages">
        <Link to="/skills">Skills</Link>
        <Link to="/updates">Update log</Link>
        <Link to="/resume">Resume</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <p>© {new Date().getFullYear()} Joaquin Barrera</p>
    </footer>
  )
}
