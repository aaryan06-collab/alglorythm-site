import { useMemo, useState } from 'react'
import { useData } from '../store/DataContext.jsx'
import EventCard, { isUpcoming } from '../components/EventCard.jsx'
import EventFormModal from '../components/EventFormModal.jsx'
import { OrbitRing } from '../components/SparkleField.jsx'

export default function Events() {
  const { events, isAdmin } = useData()
  const [filter, setFilter] = useState('upcoming')
  const [adding, setAdding] = useState(false)

  const counts = useMemo(() => ({
    upcoming: events.filter(isUpcoming).length,
    past: events.filter((e) => !isUpcoming(e)).length,
  }), [events])

  const visible = useMemo(() => {
    const list = filter === 'upcoming' ? events.filter(isUpcoming) : events.filter((e) => !isUpcoming(e))
    return [...list].sort((a, b) => {
      const diff = new Date(a.date) - new Date(b.date)
      return filter === 'upcoming' ? diff : -diff
    })
  }, [events, filter])

  return (
    <>
      <section className="section section--pale" aria-labelledby="events-title">
        <div className="container">
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">EVENTS / AlGlorythm</p>
              <h1 className="section-title" id="events-title">WHAT'S <span className="outline-word">HAPPENING</span></h1>
              <p className="section-lead">Workshops, discussions, build nights and the occasional loud argument about tabs vs spaces. There's something for every level.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="sticker sticker-purple">{counts.upcoming} UPCOMING / {counts.past} PAST ✦</span>
              {isAdmin && <button className="btn btn-ink" onClick={() => setAdding(true)}>+ ADD EVENT</button>}
            </div>
          </div>

          <div className="filter-bar reveal" role="group" aria-label="Filter events">
            <span className="filter-label">FILTER /</span>
            <button className={`filter-btn ${filter === 'upcoming' ? 'is-active' : ''}`} aria-pressed={filter === 'upcoming'} onClick={() => setFilter('upcoming')}>UPCOMING ({counts.upcoming})</button>
            <button className={`filter-btn ${filter === 'past' ? 'is-active' : ''}`} aria-pressed={filter === 'past'} onClick={() => setFilter('past')}>PAST ({counts.past})</button>
            <span className="filter-count">SHOWING {visible.length} EVENT{visible.length === 1 ? '' : 'S'}</span>
          </div>

          {visible.length ? (
            <div className="card-grid card-grid--tilt">
              {visible.map((event, i) => <EventCard key={event.id} event={event} index={i} />)}
            </div>
          ) : (
            <div className="empty-state">
              NO {filter.toUpperCase()} EVENTS RIGHT NOW. {filter === 'upcoming' ? 'CHECK BACK SOON — WE PLOT IN SECRET.' : 'NEW MEMORIES ARE BEING MADE.'}
            </div>
          )}
        </div>
      </section>

      <section className="section section--ink" aria-label="Event location info">
        <div className="container">
          <div className="cta-panel reveal" style={{ background: 'var(--pop)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <p className="eyebrow">WHERE WE MEET</p>
              <h2 className="cta-title">HYBRID BY DEFAULT.</h2>
              <p className="cta-copy">In-person sessions at The Grid Lab, Block B - online sessions on Discord. Every event listing tells you exactly where to show up.</p>
            </div>
            <a className="btn btn-ink" href="https://discord.gg/alglorythm" target="_blank" rel="noreferrer">JOIN THE DISCORD</a>
            <OrbitRing style={{ position: 'absolute', right: '-6%', bottom: '-55%', width: '55%', opacity: 0.4 }} />
          </div>
        </div>
      </section>

      {adding && <EventFormModal onClose={() => setAdding(false)} />}
    </>
  )
}
