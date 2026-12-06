import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const RINGS = Array.from({ length: 56 }, (_, i) => 10 + i * 12)

function Rings({ className, innerRef }) {
  return (
    <svg ref={innerRef} className={`rings ${className}`} viewBox="-700 -700 1400 1400" aria-hidden="true">
      {RINGS.map((r) => (
        <circle key={r} r={r} />
      ))}
    </svg>
  )
}

// Fixed layer behind the page: two sets of concentric rings and a soft glow.
// One ring set and the glow follow the pointer; where the two sets overlap
// they interfere, which reads as the background bending around the cursor.
export default function Background() {
  const root = useRef(null)
  const still = useRef(null)
  const moving = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const place = (x, y) => {
        gsap.set([moving.current, glow.current], { x, y })
      }
      place(window.innerWidth * 0.62, window.innerHeight * 0.42)

      if (reduced) return

      // One load moment: the rings open outwards.
      gsap.from(root.current.querySelectorAll('.rings circle'), {
        attr: { r: 0 },
        opacity: 0,
        duration: 1.6,
        ease: 'expo.out',
        stagger: { each: 0.008, from: 'start' },
      })

      const ringX = gsap.quickTo(moving.current, 'x', { duration: 1.1, ease: 'power3.out' })
      const ringY = gsap.quickTo(moving.current, 'y', { duration: 1.1, ease: 'power3.out' })
      const glowX = gsap.quickTo(glow.current, 'x', { duration: 0.35, ease: 'power3.out' })
      const glowY = gsap.quickTo(glow.current, 'y', { duration: 0.35, ease: 'power3.out' })

      // With no pointer (touch screens) the rings drift on their own.
      const drift = gsap.to({ t: 0 }, {
        t: Math.PI * 2,
        duration: 26,
        ease: 'none',
        repeat: -1,
        onUpdate() {
          const t = this.targets()[0].t
          const w = window.innerWidth
          const h = window.innerHeight
          const x = w * (0.5 + 0.3 * Math.cos(t))
          const y = h * (0.45 + 0.22 * Math.sin(t * 2))
          ringX(x); ringY(y); glowX(x); glowY(y)
        },
      })

      let resume
      const onMove = (e) => {
        if (e.pointerType === 'touch') return
        drift.pause()
        clearTimeout(resume)
        resume = setTimeout(() => drift.play(), 4000)
        ringX(e.clientX); ringY(e.clientY); glowX(e.clientX); glowY(e.clientY)
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      return () => {
        clearTimeout(resume)
        window.removeEventListener('pointermove', onMove)
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div className="bg" ref={root} aria-hidden="true">
      <Rings className="rings--still" innerRef={still} />
      <Rings className="rings--moving" innerRef={moving} />
      <div className="bg__glow" ref={glow} />
    </div>
  )
}
