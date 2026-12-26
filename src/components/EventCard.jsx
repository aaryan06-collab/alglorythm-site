import { useData } from '../store/DataContext.jsx'
import useTilt from './useTilt.js'
import EventFormModal from './EventFormModal.jsx'
import { useState } from 'react'
import { Sparkle } from './SparkleField.jsx'

export function isUpcoming(event) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const d = new Date(`${event.date}T00:00:00`)
  return d >= today
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(`${dateStr}T00:00:00`)
  return d.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
}

export default function EventCard({ event, index = 0 }) {
  const { isAdmin, deleteEvent } = useData()
  const [editing, setEditing] = useState(false)
  const ref = useTilt(true)
  const upcoming = isUpcoming(event)
  const rot = index % 2 === 0 ? -0.5 : 0.5

  return (
    <article
      ref={ref}
      className="tilt-card event-card"
      data-base-rot={`${rot}`}
      data-base-z={`${(index % 3) * 8}`}
      style={{ '--rot': `${rot}deg`, '--z': `${(index % 3) * 8}px` }}
    >
      <div className="card-media">
        {event.image ? (
          <img src={event.image} alt="" loading="lazy" />
        ) : (
          <div style={{ width: '100%', height: '100%', background: '#6B4E8A' }} />
        )}
        <span className={`card-badge ${upcoming ? '' : 'card-badge--past'}`}>{upcoming ? 'UPCOMING' : 'PAST'}</span>
        <Sparkle className="card-sparkle" size={22} color={upcoming ? '#D96C4F' : '#D8CDEE'} />
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{formatDate(event.date)}</span>
          <span className="card-meta-separator" aria-hidden="true" />
          <span>{event.time}</span>
        </div>
        <h3 className="card-title">{event.title}</h3>
        <p className="card-desc">{event.description}</p>
        <p className="card-location"><span className="marker" aria-hidden="true">âŒ–</span><span>{event.location}</span></p>
      </div>
      <div className="card-footer">
        <a className="btn btn-pop" href={event.registerLink} target="_blank" rel="noreferrer">
          {upcoming ? 'REGISTER â†—' : 'DETAILS â†—'}
        </a>
        {isAdmin && (
          <button className="btn btn-small" onClick={() => setEditing(true)}>EDIT</button>
        )}
      </div>
      {isAdmin && (
        <div className="admin-card-controls">
          <button className="btn btn-small" onClick={() => setEditing(true)}>EDIT EVENT</button>
          <button className="btn btn-small btn-danger" onClick={() => { if (window.confirm(`Delete "${event.title}"?`)) deleteEvent(event.id) }}>DELETE</button>
        </div>
      )}
      {editing && <EventFormModal event={event} onClose={() => setEditing(false)} />}
    </article>
  )
}

