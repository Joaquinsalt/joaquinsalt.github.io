import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/research', label: 'Research' },
  { to: '/hunch', label: 'HUNCH' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/activities', label: 'Activities' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        {/* trace from the initials, behind the name, to a via */}
        <span className="brand-line" aria-hidden="true"><span className="brand-pulse" /></span>
        {/* two traces coming in from the left edge into the initials */}
        <svg className="brand-in" width="56" height="30" viewBox="0 0 56 30" aria-hidden="true" focusable="false">
          <path d="M-60 5 H26 L32 11 H54" />
          <path d="M-60 25 H22 L28 19 H54" />
          <path className="brand-in-pulse" d="M-60 5 H26 L32 11 H54" pathLength={100} />
          <path className="brand-in-pulse" d="M-60 25 H22 L28 19 H54" pathLength={100} />
        </svg>
        <span className="logo">JB</span>
        <span className="brand-name">Joaquin Barrera</span>
        <svg className="brand-via" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
          <circle cx="7" cy="7" r="5" />
        </svg>
      </Link>

      <button
        className="menu-btn"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'X' : '☰'}
      </button>

      <nav className={open ? 'links open' : 'links'}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}