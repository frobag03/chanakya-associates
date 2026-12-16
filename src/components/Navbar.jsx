import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Scale } from 'lucide-react'
import Button from './Button'

const links = [
  ['About', '/about'],
  ['Practice Areas', '/practice-areas'],
  ['Our Team', '/our-team'],
  ['Our Approach', '/our-approach'],
  ['Insights', '/insights'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={close} aria-label="Chanakya Associates home">
          <span className="brand-mark"><Scale size={23} strokeWidth={1.35} /></span>
          <span className="brand-copy"><strong>CHANAKYA</strong><small>ASSOCIATES · ADVOCATES & LEGAL CONSULTANTS</small></span>
        </Link>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={`main-nav ${open ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          {links.map(([label, path]) => <NavLink key={path} to={path} onClick={close}>{label}</NavLink>)}
          <Button to="/contact" className="nav-cta">Contact Us</Button>
        </nav>
      </div>
    </header>
  )
}