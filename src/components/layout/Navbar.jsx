import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  const links = [
    { to: '/', label: 'Početna' },
    { to: '/vozila', label: 'Vozila' },
    { to: '/o-nama', label: 'O nama' },
    { to: '/finansiranje', label: 'Finansiranje' },
    { to: '/kontakt', label: 'Kontakt' },
    { to: '/admin', label: 'Admin' },
  ]

  return (
    <>
      <nav className={`titan-nav${scrolled ? ' scrolled' : ''}`}>
        <Link to="/" className="nav-logo">
          <div className="nav-logo-mark">T</div>
          TITAN AUTO
        </Link>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={pathname === l.to ? 'active' : ''}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <Link to="/prijava" className="nav-cta">Prijava</Link>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span style={menuOpen?{transform:'rotate(45deg) translate(5px,5px)'}:{}}/>
          <span style={menuOpen?{opacity:0}:{}}/>
          <span style={menuOpen?{transform:'rotate(-45deg) translate(5px,-5px)'}:{}}/>
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {links.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        <Link to="/prijava" className="nav-cta">Prijava</Link>
      </div>
    </>
  )
}
