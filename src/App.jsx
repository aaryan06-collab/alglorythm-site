import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import AdminBar from './components/AdminBar.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Team from './pages/Team.jsx'
import Events from './pages/Events.jsx'
import Partners from './pages/Partners.jsx'

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let finished = false
    let minimumDone = false
    let pageLoaded = document.readyState === 'complete'
    let minimumTimer
    let maxTimer

    const finish = () => {
      if (finished || !minimumDone || !pageLoaded) return
      finished = true
      window.clearTimeout(maxTimer)
      setLoading(false)
      document.body.classList.remove('is-loading')
    }

    document.body.classList.add('is-loading')
    minimumTimer = window.setTimeout(() => {
      minimumDone = true
      finish()
    }, 700)
    maxTimer = window.setTimeout(() => {
      if (finished) return
      finished = true
      setLoading(false)
      document.body.classList.remove('is-loading')
    }, 1800)
    const onLoad = () => {
      pageLoaded = true
      finish()
    }

    window.addEventListener('load', onLoad)
    finish()

    return () => {
      window.clearTimeout(minimumTimer)
      window.clearTimeout(maxTimer)
      window.removeEventListener('load', onLoad)
      document.body.classList.remove('is-loading')
    }
  }, [])

  useEffect(() => {
    // re-trigger reveal animations on route change
    const els = document.querySelectorAll('.reveal')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [location.pathname])

  return (
    <div className="app">
      <div className={`loading-screen${loading ? '' : ' is-hidden'}`} role={loading ? 'status' : undefined} aria-hidden={!loading}>
        <div className="loading-inner">
          <div className="loading-mark">Al<span>Glorythm</span></div>
          <div className="loading-bar"><span /></div>
          <p className="loading-note">LOADING THE COMMUNITY...</p>
        </div>
      </div>
      <a className="skip-link" href="#main">Skip to content</a>
      <AdminBar />
      <Nav />
      <main id="main" className="page-main" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/events" element={<Events />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
