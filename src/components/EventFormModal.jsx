import { useState } from 'react'
import { useData } from '../store/DataContext.jsx'
import useModalFocus from './useModalFocus.js'

const empty = {
  title: '', date: '', time: '', location: '', description: '', registerLink: '', image: '',
}

export default function EventFormModal({ event, onClose }) {
  const { saveEvent } = useData()
  const [form, setForm] = useState(() => ({ ...empty, ...(event || {}) }))

  useModalFocus(onClose)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    saveEvent(form)
    onClose()
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={event ? 'Edit event' : 'Add event'} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <form className="modal modal--wide brutal-card" onSubmit={submit}>
        <div className="modal-head">
          <p className="eyebrow">EVENT RECORD</p>
          <h2 className="modal-title">{event ? 'EDIT EVENT' : 'ADD NEW EVENT'}</h2>
        </div>
        <div className="form-grid">
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="field-label">TITLE</span>
            <input className="field-input" value={form.title} onChange={set('title')} required autoFocus placeholder="ALGO NIGHTS: GRAPH TRAVERSAL" />
          </label>
          <label className="field">
            <span className="field-label">DATE</span>
            <input className="field-input" type="date" value={form.date} onChange={set('date')} required />
          </label>
          <label className="field">
            <span className="field-label">TIME</span>
            <input className="field-input" value={form.time} onChange={set('time')} required placeholder="6:00 PM – 8:00 PM" />
          </label>
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="field-label">LOCATION / ONLINE LINK</span>
            <input className="field-input" value={form.location} onChange={set('location')} required placeholder="The Grid Lab / Online (Discord)" />
          </label>
          <label className="field" style={{ gridColumn: '1 / -1' }}>
            <span className="field-label">DESCRIPTION</span>
            <textarea className="field-input field-textarea" rows="3" value={form.description} onChange={set('description')} required placeholder="What happens at this event?" />
          </label>
          <label className="field">
            <span className="field-label">REGISTRATION LINK</span>
            <input className="field-input" type="url" value={form.registerLink} onChange={set('registerLink')} required placeholder="https://forms.gle/..." />
          </label>
          <label className="field">
            <span className="field-label">IMAGE URL</span>
            <input className="field-input" type="url" value={form.image} onChange={set('image')} placeholder="https://images.unsplash.com/..." />
          </label>
        </div>
        <p className="field-hint">Paste any image URL. Leave blank to use the purple placeholder block.</p>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>CANCEL</button>
          <button type="submit" className="btn btn-pop">{event ? 'SAVE CHANGES' : 'CREATE EVENT'}</button>
        </div>
      </form>
    </div>
  )
}
