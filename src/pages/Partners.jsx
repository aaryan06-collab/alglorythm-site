import { seedPartners } from '../data/seed.js'
import { Sparkle, OrbitRing } from '../components/SparkleField.jsx'

export default function Partners() {
  return (
    <>
      <section className="section section--pale" aria-labelledby="partners-title">
        <div className="container">
          <div className="section-head-row reveal">
            <div>
              <p className="eyebrow">PARTNERS / AlGlorythm</p>
              <h1 className="section-title" id="partners-title">THE <span className="outline-word">BACKERS</span></h1>
              <p className="section-lead">Labs, studios, toolmakers and generous humans who keep the compute running and the community free. Real logos go here when you're ready.</p>
            </div>
            <span className="sticker sticker-pop">8 PARTNERS âœ¦</span>
          </div>

          <div className="partner-grid">
            {seedPartners.map((p, i) => (
              <article className="partner-tile reveal reveal-delay-1" key={p.id} style={{ '--z': `${(i % 3) * 8}px` }}>
                <Sparkle size={20} color={i === 3 || i === 7 ? '#FBF8F3' : '#D96C4F'} />
                <div>
                  <div className="partner-mark">{p.name}</div>
                  <span className="partner-tag">{p.tag}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" aria-label="Become a partner">
        <div className="container">
          <div className="partner-cta reveal">
            <p className="eyebrow">LET'S WORK TOGETHER</p>
            <h2 className="partner-cta-title">BECOME A PARTNER.</h2>
            <p className="partner-cta-copy">Sponsor a session, host a workshop, open a build slot for our members, or just send us a very ambitious idea. We're all ears.</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
              <a className="btn btn-pop" href="mailto:alglorythm0@gmail.com?subject=AlGlorythm%20partnership">BECOME A PARTNER</a>
              <a className="btn btn-ghost" href="mailto:alglorythm0@gmail.com">JUST SAY HELLO</a>
            </div>
            <OrbitRing />
            <Sparkle style={{ right: 40, top: 30 }} size={36} color="#6B4E8A" />
          </div>
        </div>
      </section>
    </>
  )
}


