import { useEffect, useRef } from 'react'

export default function useParallax(speed = 0.12, rotation = 0) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 800px)').matches
    if (reduced || small) return
    let raf = null

    const update = () => {
      const y = window.scrollY
      const offset = Math.max(-80, Math.min(80, y * speed))
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) rotate(${rotation}deg)`
      raf = null
    }
    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [speed, rotation])

  return ref
}
