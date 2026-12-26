import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'HOME' },
  { to: '/about', label: 'ABOUT' },
  { to: '/team', label: 'TEAM' },
  { to: '/events', label: 'EVENTS' },
  { to: '/partners', label: 'PARTNERS' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="nav-inner">
        <NavLink to="/" className="brand" aria-label="AlGlorythm home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="38" height="38" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="60" cy="64" rx="52" ry="20" transform="rotate(-18 60 64)" fill="none" stroke="#221733" strokeWidth="4"/>
              <ellipse cx="60" cy="64" rx="52" ry="20" transform="rotate(-18 60 64)" fill="none" stroke="#6B4E8A" strokeWidth="2" strokeDasharray="6 5" opacity="0.7"/>
              <path fill="#221733" d="M60 12 L100 100 L82 100 L74 80 L46 80 L38 100 L20 100 Z M50 66 L60 40 L70 66 Z"/>
              <g transform="translate(60 52)">
                <polygon points="0,-18 4,-4 18,0 4,4 0,18 -4,4 -18,0 -4,-4" fill="#D96C4F" stroke="#221733" strokeWidth="2"/>
                <polygon points="0,-7 1.6,-1.6 7,0 1.6,1.6 0,7 -1.6,1.6 -7,0 -1.6,-1.6" fill="#FBF8F3"/>
              </g>
            </svg>
          </span>
          <span className="brand-wordmark">
            <span className="brand-a">A</span>l<span className="brand-g">G</span>lorythm
          </span>
        </NavLink>

        <button
          className={`nav-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul className="nav-list">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-cta-wrap">
              <a className="btn btn-pop nav-join" href="https://forms.gle/placeholder-alglorythm" target="_blank" rel="noreferrer">
                JOIN
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

