import { Link } from 'react-router-dom'
import { Sparkle, OrbitRing } from '../components/SparkleField.jsx'
import useParallax from '../components/useParallax.js'

const milestones = [
  { year: '2023', title: 'THE FIRST WHITEBOARD', copy: 'Twelve people, one borrowed room, and a very long debate about Big-O. The first AlGlorythm meetup was born.' },
  { year: '2024', title: 'GOING HYBRID', copy: 'We outgrew the room, livestreamed the sessions, and started welcoming members from three cities.' },
  { year: '2025', title: 'THE BUILD LAB', copy: 'Launched monthly build sprints. Members shipped open-source tools, demos and one extremely chaotic chatbot.' },
  { year: '2026', title: '480 STRONG', copy: 'Thirty-two events, twelve active projects, and a community that still asks the awkward questions.' },
]

const pillars = [
  { num: '01', title: 'CURIOSITY FIRST', copy: 'Questions before answers. We celebrate the person who asks why the loss curve did that weird thing.' },
  { num: '02', title: 'BUILD IN PUBLIC', copy: 'Half-finished ideas are welcome here. Show the messy middle, not just the polished demo.' },
  { num: '03', title: 'NO GATEKEEPING', copy: 'No prerequisites, no ego. Beginners get the same airtime as the people shipping models for a living.' },
  { num: '04', title: 'DEPTH OVER HYPE', copy: 'We read the paper, run the baseline and check the assumptions. Buzzwords donâ€™t get a free pass.' },
]

export default function About() {
  const parallaxRef = useParallax(0.06)

  return (
    <>
      <section className="section section--pale" aria-labelledby="about-title">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow">ABOUT / AlGlorythm</p>
            <h1 className="section-title" id="about-title">WE MAKE THE COMPLEX <span className="outline-word">FEEL DOABLE</span></h1>
            <p className="section-lead">AlGlorythm is a tech community around algorithms, AI and machine learning â€” built for people who want to understand the machinery, not just call the API.</p>
          </div>
          <div className="mission-grid">
            <div className="reveal">
              <p className="mission-statement">We believe the best way to learn is to <em>build the thing</em>, break it in public, and <span className="highlight">explain it to someone else.</span></p>
              <div style={{ marginTop: 36, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <span className="sticker">EST. 2023</span>
                <span className="sticker sticker-purple">HYBRID BY DESIGN</span>
                <span className="sticker sticker-lavender">OPEN TO ALL</span>
              </div>
            </div>
            <div className="mission-aside reveal reveal-delay-1">
              <div className="mission-note">
                <span className="note-label">WHAT THAT MEANS</span>
                Weekly sessions, paper clubs, hands-on workshops and build sprints. Sometimes we solve a problem. Sometimes we argue about which problem is worth solving. Both count.
              </div>
              <div className="mission-note" style={{ background: 'var(--pop)', transform: 'rotate(-0.5deg)' }}>
                <span className="note-label">WHO IT'S FOR</span>
                Students, engineers, researchers, designers â€” anyone who has ever muttered "wait, why does that work?" at a screen.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="do-title">
        <div className="container">
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">WHAT WE DO</p>
              <h2 className="section-title" id="do-title">THE <span className="outline-word">WORK</span></h2>
            </div>
            <div style={{ position: 'relative' }}>
              <Sparkle size={40} style={{ top: -10, left: -20 }} />
            </div>
          </div>
          <div className="do-grid">
            {[
              ['01', 'WEEKLY ALGO NIGHTS', 'Live problem-solving sessions where we work through patterns out loud. No leaderboard, just shared intuition.'],
              ['02', 'PAPER CLUB', 'A slow read of one influential paper each month. We translate notation into plain language, together.'],
              ['03', 'BUILD SPRINTS', 'Weekend sprints to turn an idea into a working prototype. Demos are rough and celebrated anyway.'],
              ['04', 'WORKSHOPS', 'Focused half-days on tools that matter: evals, agents, data pipelines, visualization and everything in between.'],
            ].map(([num, title, copy], i) => (
              <article className={`do-item reveal reveal-delay-${(i % 3) + 1}`} key={title}>
                <span className="do-num">[{num}]</span>
                <h3 className="do-title">{title}</h3>
                <p className="do-copy">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink" aria-labelledby="timeline-title">
        <div className="container">
          <span className="outline-sticker" aria-hidden="true">RECEIPTS</span>
          <div className="section-head reveal" style={{ position: 'relative', zIndex: 2 }}>
            <p className="eyebrow">HOW WE GOT HERE</p>
            <h2 className="section-title" id="timeline-title">A SHORT <span className="outline-word">TIMELINE</span></h2>
          </div>
          <div className="timeline" style={{ position: 'relative', zIndex: 2 }}>
            {milestones.map((m) => (
              <article className="timeline-item reveal" key={m.year}>
                <div className="timeline-dot" aria-hidden="true">âœ¦</div>
                <span className="timeline-year">{m.year}</span>
                <h3 className="timeline-title">{m.title}</h3>
                <p className="timeline-copy">{m.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--grid" aria-labelledby="pillars-title">
        <div ref={parallaxRef} className="parallax" aria-hidden="true" style={{ position: 'absolute', right: -80, top: 40, width: 420, opacity: 0.4 }}>
          <OrbitRing />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">OUR PILLARS</p>
              <h2 className="section-title" id="pillars-title">FOUR BIG <span className="outline-word">BLOCKS</span></h2>
            </div>
            <span className="sticker sticker-pop">NON-NEGOTIABLE âœ¦</span>
          </div>
          <div className="pillars">
            {pillars.map((p) => (
              <article className="pillar reveal" key={p.num}>
                <span className="pillar-num">{p.num}</span>
                <Sparkle style={{ right: 20, top: 20 }} size={30} color={p.num === '04' ? '#FBF8F3' : '#D96C4F'} />
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-copy">{p.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--pale" aria-label="Join call to action">
        <div className="container">
          <div className="cta-panel reveal">
            <div>
              <p className="eyebrow">SO, COME BY</p>
              <h2 className="cta-title">YOUR FIRST SESSION IS ONE CLICK AWAY.</h2>
              <p className="cta-copy">No RSVP etiquette, no awkward initiation ritual. Just show up curious.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a className="btn btn-ink" href="https://forms.gle/placeholder-alglorythm" target="_blank" rel="noreferrer">JOIN AlGlorythm â†—</a>
              <Link className="btn btn-ghost" to="/team">MEET THE TEAM â†’</Link>
            </div>
            <Sparkle style={{ right: 24, bottom: 20 }} size={54} color="#6B4E8A" />
          </div>
        </div>
      </section>
    </>
  )
}

