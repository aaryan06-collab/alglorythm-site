import { useState } from 'react'
import { useData } from '../store/DataContext.jsx'
import useModalFocus from './useModalFocus.js'

const empty = {
  name: '', role: '', bio: '', photo: '',
  linkedin: 'https://linkedin.com', github: 'https://github.com', instagram: 'https://instagram.com',
}

export default function MemberFormModal({ member, onClose }) {
  const { saveMember } = useData()
  const [form, setForm] = useState(() => {
    if (!member) return empty
    const { links = {}, ...rest } = member
    return { ...empty, ...rest, linkedin: links.linkedin || '', github: links.github || '', instagram: links.instagram || '' }
  })

  useModalFocus(onClose)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    saveMember({
      id: member?.id,
      name: form.name,
      role: form.role,
      bio: form.bio,
      photo: form.photo,
      links: { linkedin: form.linkedin, github: form.github, instagram: form.instagram },
    })
    onClose()
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={member ? 'Edit team member' : 'Add team member'} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <form className="modal modal--wide brutal-card" onSubmit={submit}>
        <div className="modal-head">
          <p className="eyebrow">TEAM RECORD</p>
          <h2 className="modal-title">{member ? 'EDIT MEMBER' : 'ADD NEW MEMBER'}</h2>
        </div>
        <div className="form-grid">
          <label className="field">
            <span className="field-label">NAME</span>
            <input className="field-input" value={form.name} onChange={set('name')} required autoFocus placeholder="Full name" />
          </label>
          <label className="field">
            <span className="field-label">ROLE</span>
            <input className="field-input" value={form.role} onChange={set('role')} required placeholder="ML ENGINEER" />
          </label>
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="field-label">SHORT BIO</span>
            <textarea className="field-input field-textarea" rows="2" value={form.bio} onChange={set('bio')} required placeholder="One or two lines about this person." />
          </label>
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="field-label">PHOTO URL</span>
            <input className="field-input" type="url" value={form.photo} onChange={set('photo')} placeholder="https://images.unsplash.com/..." />
          </label>
          <label className="field">
            <span className="field-label">LINKEDIN</span>
            <input className="field-input" type="url" value={form.linkedin} onChange={set('linkedin')} placeholder="https://linkedin.com/in/..." />
          </label>
          <label className="field">
            <span className="field-label">GITHUB</span>
            <input className="field-input" type="url" value={form.github} onChange={set('github')} placeholder="https://github.com/..." />
          </label>
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="field-label">INSTAGRAM</span>
            <input className="field-input" type="url" value={form.instagram} onChange={set('instagram')} placeholder="https://instagram.com/..." />
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>CANCEL</button>
          <button type="submit" className="btn btn-pop">{member ? 'SAVE CHANGES' : 'ADD MEMBER'}</button>
        </div>
      </form>
    </div>
  )
}

