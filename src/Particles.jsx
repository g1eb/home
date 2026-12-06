import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const REPEL_RADIUS = 150 // px around the pointer that particles avoid
const REPEL_PUSH = 900 // how hard they are pushed away
const SPRING = 2.2 // how quickly a pushed particle drifts back to its path
const DAMPING = 3.2

const random = (min, max) => min + Math.random() * (max - min)

function makeParticle(width, height, anywhere) {
  const r = random(1.2, 5)
  return {
    r,
    x: random(0, width),
    y: anywhere ? random(0, height) : height + r + random(0, 80),
    rise: random(12, 30) + (5 - r) * 2, // px per second; small ones rise faster
    swayAmp: random(6, 26),
    swaySpeed: random(0.25, 0.7),
    phase: random(0, Math.PI * 2),
    alpha: random(0.14, 0.42),
    // Displacement from the path, and its velocity, when the pointer pushes it.
    dx: 0, dy: 0, vx: 0, vy: 0,
  }
}

// Small particles that rise slowly behind the page, like steam, sway as they
// go and move out of the way of the pointer. Drawn on one canvas; paused by the browser when the
// tab is hidden, and not started at all when reduced motion is requested.
export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let particles = []
    let pointer = null

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(26, Math.min(80, Math.round((width * height) / 20000)))
      while (particles.length < count) particles.push(makeParticle(width, height, true))
      particles.length = count
    }

    const tick = (time, deltaMs) => {
      const dt = Math.min(deltaMs, 50) / 1000 // a long pause must not fling particles
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < particles.length; i++) {
        const b = particles[i]
        b.y -= b.rise * dt
        b.phase += b.swaySpeed * dt
        const pathX = b.x + Math.sin(b.phase) * b.swayAmp
        let x = pathX + b.dx
        let y = b.y + b.dy

        if (pointer) {
          const ox = x - pointer.x
          const oy = y - pointer.y
          const dist = Math.hypot(ox, oy)
          if (dist < REPEL_RADIUS && dist > 0.01) {
            const push = (1 - dist / REPEL_RADIUS) ** 2 * REPEL_PUSH * dt
            b.vx += (ox / dist) * push
            b.vy += (oy / dist) * push
          }
        }
        b.vx += (-b.dx * SPRING - b.vx * DAMPING) * dt
        b.vy += (-b.dy * SPRING - b.vy * DAMPING) * dt
        b.dx += b.vx * dt
        b.dy += b.vy * dt
        x = pathX + b.dx
        y = b.y + b.dy

        if (b.y < -b.r - 40) {
          particles[i] = makeParticle(width, height, false)
          continue
        }
        ctx.fillStyle = `rgba(255, 244, 236, ${b.alpha})`
        ctx.beginPath()
        ctx.arc(x, y, b.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const onMove = (e) => {
      if (e.pointerType !== 'touch') pointer = { x: e.clientX, y: e.clientY }
    }
    const onLeave = () => { pointer = null }

    resize()
    gsap.ticker.add(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas className="bg__particles" ref={ref} />
}
