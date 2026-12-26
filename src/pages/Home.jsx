import { Link } from 'react-router-dom'
import { useData } from '../store/DataContext.jsx'
import { seedStats } from '../data/seed.js'
import { isUpcoming } from '../components/EventCard.jsx'
import Marquee from '../components/Marquee.jsx'
import { Sparkle, OrbitRing } from '../components/SparkleField.jsx'
import useParallax from '../components/useParallax.js'

function formatShort(dateStr) {
  const d = new Date(`${dateStr}T00:00:00`)
  return d.toLocaleDateString('en-US', { day: '2-digit', month: 'short' }).toUpperCase()
}

export default function Home() {
  const { events } = useData()
  const parallaxRef = useParallax(0.06, -8)
  const upcoming = events.filter(isUpcoming).slice(0, 3)
  const featured = upcoming.length ? upcoming : events.slice(0, 3)

  const ticker = [
    'ALGORITHMS / AI / ML',
    ...seedStats.map((s) => `${s.value} ${s.label}`),
    ...upcoming.map((e) => `${e.title} — ${formatShort(e.date)}`),
    'WEEKLY SESSIONS',
    'OPEN TO ALL LEVELS',
  ]

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">A COMMUNITY FOR BUILDERS / EST. 2023</p>
            <h1 className="hero-wordmark" id="hero-title">
              <span className="hero-wordmark-line"><span className="char-a">A</span>l<span className="char-g">G</span>lorythm</span>
            </h1>
            <p className="hero-tagline">
              Where algorithms, machine learning, and curious people meet. <strong>Learn it properly. Build it for real.</strong>
            </p>
            <div className="hero-actions">
              <a className="btn btn-pop" href="https://forms.gle/placeholder-alglorythm" target="_blank" rel="noreferrer">JOIN THE COMMUNITY</a>
              <Link className="btn btn-ghost" to="/events">SEE EVENTS</Link>
            </div>
            <div className="hero-subnote">
              <span><span className="dot" aria-hidden="true" /> WEEKLY SESSIONS</span>
              <span><span className="dot" aria-hidden="true" /> ONLINE + IN-PERSON</span>
              <span><span className="dot" aria-hidden="true" /> ALL LEVELS</span>
            </div>
          </div>

          <div className="hero-visual">
            <div ref={parallaxRef} className="hero-orbit-wrap parallax" aria-hidden="true">
              <svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <ellipse cx="210" cy="90" rx="190" ry="70" fill="none" stroke="#221733" strokeWidth="2.5" />
                <ellipse cx="210" cy="90" rx="190" ry="70" fill="none" stroke="#6B4E8A" strokeWidth="1.5" strokeDasharray="8 10" />
                <circle cx="392" cy="115" r="6" fill="#D96C4F" stroke="#221733" strokeWidth="2" />
              </svg>
            </div>
            <Sparkle className="hero-sparkle s1" size={36} color="#D96C4F" />
            <Sparkle className="hero-sparkle s3" size={24} color="#6B4E8A" />
            <Sparkle className="hero-sparkle s4" size={18} color="#221733" />

            <div className="hero-poster">
              <div className="poster-top">
                <span className="poster-label">COMMUNITY BOARD</span>
                <span className="poster-label poster-label-right">VOL. 01</span>
              </div>
              <div className="poster-main">
                <p className="poster-kicker">NEXT GATHERING</p>
                <p className="poster-title">{upcoming.length ? upcoming[0].title : 'NEW SESSION SOON'}</p>
                <p className="poster-meta">{upcoming.length ? `${formatShort(upcoming[0].date)} · ${upcoming[0].location}` : 'Check the events page for details'}</p>
              </div>
              <div className="poster-bottom">
                <div className="poster-stat">
                  <span className="poster-stat-value">480+</span>
                  <span className="poster-stat-label">MEMBERS</span>
                </div>
                <div className="poster-stat">
                  <span className="poster-stat-value">32</span>
                  <span className="poster-stat-label">EVENTS</span>
                </div>
                <div className="poster-stat">
                  <span className="poster-stat-value">12</span>
                  <span className="poster-stat-label">PROJECTS</span>
                </div>
              </div>
            </div>
            <span className="sticker hero-sticker">ALL WELCOME</span>
          </div>
        </div>

        <Marquee items={ticker} speed={42} />
      </section>

      <section className="section section--grid featured-strip" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">ON THE CALENDAR</p>
              <h2 className="section-title" id="featured-title">FEATURED <span className="outline-word">EVENTS</span></h2>
            </div>
            <Link className="btn btn-ghost" to="/events">ALL EVENTS</Link>
          </div>
          <div className="featured-list">
            {featured.map((e, i) => (
              <Link className={`featured-item reveal reveal-delay-${Math.min(i + 1, 3)}`} to="/events" key={e.id}>
                <div className="featured-top">
                  <span className="featured-number">0{i + 1}</span>
                  <span className="featured-date">{formatShort(e.date)}</span>
                </div>
                <h3 className="featured-title">{e.title}</h3>
                <p className="featured-meta">{e.time} · {e.location}</p>
                <span className="featured-link">View event</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="about-teaser-title">
        <div className="container">
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">THE SHORT VERSION</p>
              <h2 className="section-title" id="about-teaser-title">NOT JUST A <span className="outline-word">CLUB</span></h2>
              <p className="section-lead">A community of builders, researchers, and people who want to understand how things actually work.</p>
            </div>
          </div>
          <div className="teaser-grid">
            <Link className="teaser-card teaser-card--about reveal" to="/about">
              <span className="teaser-index">01 / ABOUT</span>
              <h3 className="teaser-title">MISSION<br/>&amp; VALUES</h3>
              <p className="teaser-copy">Why we exist, what we do, and the principles we work by.</p>
              <span className="teaser-go">Read more</span>
            </Link>
            <Link className="teaser-card teaser-card--team reveal reveal-delay-1" to="/team">
              <span className="teaser-index">02 / TEAM</span>
              <h3 className="teaser-title">THE<br/>PEOPLE</h3>
              <p className="teaser-copy">The people running sessions, reviewing code, and keeping things moving.</p>
              <span className="teaser-go">Meet the team</span>
            </Link>
            <Link className="teaser-card teaser-card--partners reveal reveal-delay-2" to="/partners">
              <span className="teaser-index">03 / PARTNERS</span>
              <h3 className="teaser-title">OUR<br/>PARTNERS</h3>
              <p className="teaser-copy">The labs, studios, and toolmakers backing the community.</p>
              <span className="teaser-go">See partners</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--ink" aria-label="Join call to action">
        <div className="container">
          <div className="join-band reveal">
            <div>
              <p className="eyebrow">COME BY</p>
              <h2 className="join-band-title">Your first session is one click away.</h2>
              <p className="join-band-copy">No gatekeeping, no prerequisites. Just show up curious.</p>
            </div>
            <a className="btn btn-pop" href="https://forms.gle/placeholder-alglorythm" target="_blank" rel="noreferrer">JOIN AlGlorythm</a>
          </div>
        </div>
      </section>
    </>
  )
}
