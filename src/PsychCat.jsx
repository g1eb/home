import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// The psych.cat mascot: a black cat peeking in from the bottom of the card.
// It pops up once when the card scrolls into view, and its pupils follow the
// pointer, as they do on psych.cat itself. Drawn from the site's own artwork.

const EYES = [
  { cx: 124.794919, cy: 250.493649 },
  { cx: 274.794919, cy: 250.493649 },
]
const PUPIL_REST = { dx: -11, dy: 20 } // where the artwork has the cat looking
const PUPIL_REACH = 28 // how far a pupil can move from the centre of its eye

export default function PsychCat() {
  const svg = useRef(null)
  const cat = useRef(null)
  const body = useRef(null)
  const pupils = useRef([])

  // Pop up from below the first time the card is on screen.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // The cat leans 30 degrees, so "down" for the cat is down and to the right.
    gsap.set(cat.current, { x: 300, y: 520 })
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return
      observer.disconnect()
      gsap.to(cat.current, { x: 0, y: 0, duration: 1.1, delay: 0.25, ease: 'back.out(1.3)' })
    }, { threshold: 0.4 })
    observer.observe(svg.current)
    return () => {
      observer.disconnect()
      gsap.killTweensOf(cat.current)
    }
  }, [])

  // Pupils follow the pointer.
  useEffect(() => {
    const moves = pupils.current.map((pupil) => ({
      x: gsap.quickTo(pupil, 'x', { duration: 0.25, ease: 'power3.out' }),
      y: gsap.quickTo(pupil, 'y', { duration: 0.25, ease: 'power3.out' }),
    }))
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      const matrix = body.current.getScreenCTM()
      if (!matrix) return
      // The pointer, in the cat's own (rotated) coordinates.
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse())
      EYES.forEach((eye, i) => {
        const dx = p.x - eye.cx
        const dy = p.y - eye.cy
        const distance = Math.hypot(dx, dy) || 1
        const reach = Math.min(distance, PUPIL_REACH)
        moves[i].x((dx / distance) * reach - PUPIL_REST.dx)
        moves[i].y((dy / distance) * reach - PUPIL_REST.dy)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <svg ref={svg} className="card__thumb" viewBox="0 30 730 456" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="0" y="0" width="730" height="630" fill="#fff" />
      <g ref={cat}>
        <g ref={body} transform="translate(411, 504) rotate(-30) translate(-411, -504) translate(211, 49)">
          <polygon fill="#111" points="0 0 125 125 200 125 275 125 400 0 400 395 400 910 0 910" />
          {EYES.map((eye) => <circle key={eye.cx} fill="#fff" cx={eye.cx} cy={eye.cy} r="50" />)}
          <polygon fill="#fff" transform="translate(199.7949, 357.4936) rotate(45) translate(-199.7949, -357.4936)" points="224.794919 332.493649 224.794919 382.493649 174.794919 382.493649" />
          {EYES.map((eye, i) => (
            <circle key={eye.cx} ref={(el) => { pupils.current[i] = el }} fill="#111"
              cx={eye.cx + PUPIL_REST.dx} cy={eye.cy + PUPIL_REST.dy} r="20" />
          ))}
        </g>
      </g>
    </svg>
  )
}
