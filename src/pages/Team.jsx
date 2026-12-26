import { useCallback, useEffect, useRef, useState } from 'react'
import { useData } from '../store/DataContext.jsx'
import TeamCard from '../components/TeamCard.jsx'
import MemberFormModal from '../components/MemberFormModal.jsx'
import { Sparkle } from '../components/SparkleField.jsx'

export default function Team() {
  const { team, isAdmin } = useData()
  const [adding, setAdding] = useState(false)
  const railRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false })
  const pauseRef = useRef({ hover: false, drag: false, focus: false })
  const [paused, setPaused] = useState(false)
  const [edges, setEdges] = useState({ start: true, end: false })

  const syncPaused = useCallback(() => {
    setPaused(pauseRef.current.hover || pauseRef.current.drag || pauseRef.current.focus)
  }, [])

  const updateEdges = useCallback(() => {
    const el = railRef.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    updateEdges()
    const el = railRef.current
    if (!el) return
    el.addEventListener('scroll', updateEdges, { passive: true })
    window.addEventListener('resize', updateEdges)
    return () => {
      el.removeEventListener('scroll', updateEdges)
      window.removeEventListener('resize', updateEdges)
    }
  }, [updateEdges, team.length])

  const prefersReducedMotion = useCallback(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  const stepSize = useCallback(() => {
    const el = railRef.current
    const item = el?.querySelector('.swipe-item')
    if (!el || !item) return el?.clientWidth || 0
    const styles = window.getComputedStyle(el)
    const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0
    return item.getBoundingClientRect().width + gap
  }, [])

  const scrollRail = useCallback((direction) => {
    const el = railRef.current
    if (!el) return
    el.scrollBy({ left: direction * stepSize(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [prefersReducedMotion, stepSize])

  const autoAdvance = useCallback(() => {
    const el = railRef.current
    if (!el || el.scrollWidth <= el.clientWidth + 4) return
    const maxScroll = el.scrollWidth - el.clientWidth
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
    if (el.scrollLeft >= maxScroll - 4) {
      el.scrollTo({ left: 0, behavior })
    } else {
      el.scrollBy({ left: stepSize(), behavior })
    }
  }, [prefersReducedMotion, stepSize])

  useEffect(() => {
    if (paused || team.length <= 1 || prefersReducedMotion()) return
    const timer = window.setInterval(autoAdvance, 3600)
    return () => window.clearInterval(timer)
  }, [autoAdvance, paused, prefersReducedMotion, team.length])

  const onPointerDown = (event) => {
    pauseRef.current.drag = true
    syncPaused()
    const el = railRef.current
    if (!el || event.pointerType === 'touch' || event.button !== 0) return
    dragRef.current = { active: true, startX: event.clientX, scrollLeft: el.scrollLeft, moved: false }
    el.setPointerCapture?.(event.pointerId)
    el.classList.add('is-dragging')
  }

  const onPointerMove = (event) => {
    const el = railRef.current
    if (!el || !dragRef.current.active) return
    const distance = event.clientX - dragRef.current.startX
    if (Math.abs(distance) > 6) dragRef.current.moved = true
    el.scrollLeft = dragRef.current.scrollLeft - distance
  }

  const onPointerUp = (event) => {
    pauseRef.current.drag = false
    syncPaused()
    const el = railRef.current
    if (!el || !dragRef.current.active) return
    dragRef.current.active = false
    el.classList.remove('is-dragging')
    try { el.releasePointerCapture?.(event.pointerId) } catch {}
    if (dragRef.current.moved) {
      const index = Math.round(el.scrollLeft / stepSize())
      el.scrollTo({ left: index * stepSize(), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      window.setTimeout(() => { dragRef.current.moved = false }, 120)
    }
  }

  const onClickCapture = (event) => {
    if (!dragRef.current.moved) return
    event.preventDefault()
    event.stopPropagation()
    dragRef.current.moved = false
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollRail(1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollRail(-1)
    }
  }

  return (
    <>
      <section className="section section--pale" aria-labelledby="team-title">
        <div className="container">
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">TEAM / AlGlorythm</p>
              <h1 className="section-title" id="team-title">THE <span className="outline-word">HUMANS</span></h1>
              <p className="section-lead">{team.length} people, one shared obsession, and a suspicious amount of sticky notes. Say hi — none of us bite (much).</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="sticker sticker-pop">{team.length} MEMBERS</span>
              {isAdmin && <button className="btn btn-ink" onClick={() => setAdding(true)}>+ ADD MEMBER</button>}
            </div>
          </div>

          {team.length > 0 && (
            <div
              className="swipe-rail"
              onMouseEnter={() => { pauseRef.current.hover = true; syncPaused() }}
              onMouseLeave={() => { pauseRef.current.hover = false; syncPaused() }}
              onFocus={() => { pauseRef.current.focus = true; syncPaused() }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  pauseRef.current.focus = false
                  syncPaused()
                }
              }}
            >
              <div className="swipe-rail-head">
                <p className="swipe-hint">AUTO-SCROLLING — SWIPE / DRAG TO EXPLORE</p>
                <div className="swipe-actions">
                  <button className="swipe-btn" onClick={() => scrollRail(-1)} disabled={edges.start} aria-label="Previous team member">←</button>
                  <button className="swipe-btn" onClick={() => scrollRail(1)} disabled={edges.end} aria-label="Next team member">→</button>
                </div>
              </div>
              <div
                ref={railRef}
                className="swipe-track"
                role="region"
                aria-roledescription="carousel"
                aria-label="Team members"
                tabIndex={0}
                onKeyDown={onKeyDown}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onClickCapture={onClickCapture}
              >
                {team.map((member, i) => (
                  <div className="swipe-item" key={member.id}>
                    <TeamCard member={member} index={i} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {team.length === 0 && (
            <div className="empty-state">NO TEAM MEMBERS YET. {isAdmin ? 'ADD ONE ABOVE.' : 'CHECK BACK SOON.'}</div>
          )}
        </div>
      </section>

      <section className="section section--ink" aria-label="Join the team">
        <div className="container">
          <div className="cta-panel reveal" style={{ background: 'var(--lavender-light)', color: 'var(--ink)' }}>
            <div>
              <p className="eyebrow">WANNA JOIN THE CREW?</p>
              <h2 className="cta-title">WE ALWAYS HAVE ROOM FOR ONE MORE.</h2>
              <p className="cta-copy">Help run a session, review a paper, or just bring snacks. There's a place for you.</p>
            </div>
            <a className="btn btn-ink" href="#contact">GET IN TOUCH</a>
            <Sparkle style={{ right: 26, top: 20 }} size={44} color="#D96C4F" />
          </div>
        </div>
      </section>

      {adding && <MemberFormModal onClose={() => setAdding(false)} />}
    </>
  )
}
