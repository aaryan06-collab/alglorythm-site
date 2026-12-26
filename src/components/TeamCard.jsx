import { useEffect, useState } from 'react'
import { useData } from '../store/DataContext.jsx'
import useTilt from './useTilt.js'
import MemberFormModal from './MemberFormModal.jsx'

function Icon({ name }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'linkedin') return <svg {...common}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
  if (name === 'instagram') return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  return <svg {...common}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
}

export default function TeamCard({ member, index = 0 }) {
  const { isAdmin, deleteMember } = useData()
  const [editing, setEditing] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)
  const ref = useTilt(true)

  useEffect(() => { setImageFailed(false) }, [member.photo])
  const rot = index % 2 === 0 ? 0.4 : -0.6
  const links = member.links || {}

  return (
    <article
      ref={ref}
      className="tilt-card team-card"
      data-base-rot={`${rot}`}
      data-base-z={`${(index % 3) * 6}`}
      style={{ '--rot': `${rot}deg`, '--z': `${(index % 3) * 6}px` }}
    >
      <div className="card-media">
        {member.photo && !imageFailed ? (
          <img src={member.photo} alt={`Portrait of ${member.name}`} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center', background: '#6B4E8A', color: '#D96C4F', fontFamily: 'Archivo Black, sans-serif', fontSize: '4rem' }}>
            {member.name ? member.name[0].toUpperCase() : '?'}
          </div>
        )}
        <span className="card-badge">#{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="card-body">
        <span className="team-role">{member.role}</span>
        <h3 className="team-name">{member.name}</h3>
        <p className="card-desc">{member.bio}</p>
        <div className="team-socials">
          {links.linkedin && <a className="team-social team-social-icon" href={links.linkedin} target="_blank" rel="noreferrer" aria-label={`${member.name} on LinkedIn`} title="LinkedIn"><Icon name="linkedin" /></a>}
          {links.github && <a className="team-social team-social-icon" href={links.github} target="_blank" rel="noreferrer" aria-label={`${member.name} on GitHub`} title="GitHub"><Icon name="github" /></a>}
          {links.instagram && <a className="team-social team-social-icon" href={links.instagram} target="_blank" rel="noreferrer" aria-label={`${member.name} on Instagram`} title="Instagram"><Icon name="instagram" /></a>}
        </div>
      </div>
      {isAdmin && (
        <div className="admin-card-controls">
          <button className="btn btn-small" onClick={() => setEditing(true)}>EDIT MEMBER</button>
          <button className="btn btn-small btn-danger" onClick={() => { if (window.confirm(`Delete ${member.name}?`)) deleteMember(member.id) }}>DELETE</button>
        </div>
      )}
      {editing && <MemberFormModal member={member} onClose={() => setEditing(false)} />}
    </article>
  )
}

