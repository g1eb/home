import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Particles from './Particles.jsx'

// Fixed layer behind the page: rising particles, and one beam of light, like a
// flashlight pointed at the page. The beam follows the pointer; on touch
// screens, where there is no pointer, it drifts slowly on its own.
export default function Background() {
  const beam = useRef(null)

  useEffect(() => {
    const el = beam.current
    gsap.set(el, { x: window.innerWidth * 0.68, y: window.innerHeight * 0.36 })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const toX = gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power3.out' })
    const toY = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power3.out' })

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const onMove = (e) => {
        toX(e.clientX)
        toY(e.clientY)
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      return () => window.removeEventListener('pointermove', onMove)
    }

    const drift = gsap.to({ t: 0 }, {
      t: Math.PI * 2,
      duration: 30,
      ease: 'none',
      repeat: -1,
      onUpdate() {
        const t = this.targets()[0].t
        toX(window.innerWidth * (0.5 + 0.3 * Math.cos(t)))
        toY(window.innerHeight * (0.4 + 0.2 * Math.sin(t * 2)))
      },
    })
    return () => drift.kill()
  }, [])

  return (
    <div className="bg" aria-hidden="true">
      <Particles />
      <div className="bg__beam" ref={beam} />
    </div>
  )
}
