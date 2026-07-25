import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/research', label: 'Research' },
  { to: '/blog', label: 'Writing' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `${isActive ? 'text-ink font-medium border-b-2 border-brass' : 'text-slate'} pb-1 hover:text-brass transition-colors`

  return (
    <div className="sticky top-0 z-50 px-4 mx-auto border-b navbar bg-paper/90 backdrop-blur border-line sm:px-8 max-w-content">
      <div className="navbar-start">
        <img className='w-8 h-6 mr-5' src="/images/logo.png" alt="" />
        <NavLink to="/" className="text-lg font-semibold font-display text-ink">
          Shahidul Islam Tashin,B.Sc
        </NavLink>
      </div>

      <div className="hidden text-sm navbar-end md:flex gap-7">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className="navbar-end md:hidden">
        <button
          className="font-mono text-xs btn btn-ghost btn-sm"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <ul className="absolute left-0 right-0 flex flex-col gap-4 p-6 border-b top-full bg-paper border-line md:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} onClick={() => setOpen(false)} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
