import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminGate from './AdminGate.jsx'
import { socialLinks } from '../data/seed.js'

function SocialIcon({ name }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'linkedin') return (
    <svg {...common}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
  )
  if (name === 'instagram') return (
    <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  )
  if (name === 'github') return (
    <svg {...common}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
  )
  return (
    <svg {...common}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  )
}

const socials = [
  { key: 'linkedin', label: 'LinkedIn', href: socialLinks.linkedin },
  { key: 'instagram', label: 'Instagram', href: socialLinks.instagram },
  { key: 'github', label: 'GitHub', href: socialLinks.github },
  { key: 'discord', label: 'Discord', href: socialLinks.discord },
]

export default function Footer() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`AlGlorythm message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\nâ€” ${form.name} (${form.email})`)
    window.location.href = `mailto:alglorythm0@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand-block">
          <div className="footer-wordmark" aria-label="AlGlorythm">
            <span className="brand-a">A</span>l<span className="brand-g">G</span>lorythm
          </div>
          <p className="footer-tagline">ALGORITHMS. AI. MACHINE LEARNING.<br />A COMMUNITY THAT BUILDS OUT LOUD.</p>
          <div className="footer-sparkle" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="60" cy="64" rx="52" ry="20" transform="rotate(-18 60 64)" fill="none" stroke="#D8CDEE" strokeWidth="3"/>
              <path fill="#D8CDEE" d="M60 18 L94 96 L79 96 L72 79 L48 79 L41 96 L26 96 Z M51 67 L60 45 L69 67 Z"/>
              <g transform="translate(60 55)">
                <polygon points="0,-16 3.5,-3.5 16,0 3.5,3.5 0,16 -3.5,3.5 -16,0 -3.5,-3.5" fill="#D96C4F" stroke="#221733" strokeWidth="1.5"/>
              </g>
            </svg>
          </div>
        </div>

        <div className="footer-nav-block">
          <p className="footer-label">NAVIGATE</p>
          <ul className="footer-links">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/about">ABOUT</Link></li>
            <li><Link to="/team">TEAM</Link></li>
            <li><Link to="/events">EVENTS</Link></li>
            <li><Link to="/partners">PARTNERS</Link></li>
          </ul>
        </div>

        <div className="footer-contact-block">
          <p className="footer-label">GET IN TOUCH</p>
          <a className="footer-email" href="mailto:alglorythm0@gmail.com">alglorythm0@gmail.com</a>
          <ul className="footer-socials">
            {socials.map((s) => (
              <li key={s.key}>
                <a href={s.href} target="_blank" rel="noreferrer" className="social-icon" aria-label={s.label} title={s.label}>
                  <SocialIcon name={s.key} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-form-block">
          <p className="footer-label">DROP A MESSAGE</p>
          <form className="footer-form" onSubmit={onSubmit}>
            <label className="field field-compact">
              <span className="field-label">NAME</span>
              <input className="field-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required />
            </label>
            <label className="field field-compact">
              <span className="field-label">EMAIL</span>
              <input className="field-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required />
            </label>
            <label className="field field-compact">
              <span className="field-label">MESSAGE</span>
              <textarea className="field-input field-textarea" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Say hello, pitch a collab, ask a question..." required />
            </label>
            <button type="submit" className="btn btn-pop btn-block">{sent ? 'OPENING MAIL...' : 'SEND MESSAGE'}</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">Â© {new Date().getFullYear()} <span className="footer-copy-name">AlGlorythm</span>. BUILT BY THE COMMUNITY.</p>
        <p className="footer-copy footer-copy-right">
          <span className="footer-mantra">LEARN LOUD. BUILD REAL.</span>
          <AdminGate />
        </p>
      </div>
    </footer>
  )
}



