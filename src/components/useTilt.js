import { useEffect, useRef } from 'react'

export default function useTilt(enabled = true) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      const baseRot = parseFloat(el.dataset.baseRot || '0')
      const baseZ = parseFloat(el.dataset.baseZ || '0')
      el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateZ(${baseZ}px) rotate(${baseRot}deg) translate(-2px, -2px)`
    }
    const onLeave = () => {
      const baseRot = el.dataset.baseRot || '0'
      const baseZ = el.dataset.baseZ || '0'
      el.style.transform = `translateZ(${baseZ}px) rotate(${baseRot}deg)`
    }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  return ref
}
