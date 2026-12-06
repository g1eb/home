import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const REPEL_RADIUS = 150 // px around the pointer that bubbles avoid
const REPEL_PUSH = 900 // how hard they are pushed away
const SPRING = 2.2 // how quickly a pushed bubble drifts back to its path
const DAMPING = 3.2

const random = (min, max) => min + Math.random() * (max - min)

function makeBubble(width, height, anywhere) {
  // Mostly small motes, a few larger soap bubbles.
  const r = Math.random() < 0.72 ? random(1.5, 5) : random(7, 20)
  return {
    r,
    x: random(0, width),
    y: anywhere ? random(0, height) : height + r + random(0, 80),
    rise: random(10, 26) + (20 - r) * 0.5, // px per second; small ones rise faster
    swayAmp: random(6, 26),
    swaySpeed: random(0.25, 0.7),
    phase: random(0, Math.PI * 2),
    alpha: random(0.16, 0.5),
    // Displacement from the path, and its velocity, when the pointer pushes it.
    dx: 0, dy: 0, vx: 0, vy: 0,
  }
}

// Bubbles that rise slowly behind the page, sway as they go and move out of
// the way of the pointer. Drawn on one canvas; paused by the browser when the
// tab is hidden, and not started at all when reduced motion is requested.
export default function Particles() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let bubbles = []
    let pointer = null

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(22, Math.min(70, Math.round((width * height) / 24000)))
      while (bubbles.length < count) bubbles.push(makeBubble(width, height, true))
      bubbles.length = count
    }

    const draw = (b, x, y) => {
      if (b.r < 6) {
        ctx.fillStyle = `rgba(255, 244, 236, ${b.alpha * 0.8})`
        ctx.beginPath()
        ctx.arc(x, y, b.r, 0, Math.PI * 2)
        ctx.fill()
        return
      }
      ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 0.1})`
      ctx.strokeStyle = `rgba(255, 255, 255, ${b.alpha})`
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(x, y, b.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      // The highlight that makes it read as a soap bubble.
      ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, b.alpha * 1.8)})`
      ctx.lineWidth = Math.max(1.2, b.r * 0.14)
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(x, y, b.r * 0.62, Math.PI * 1.08, Math.PI * 1.42)
      ctx.stroke()
    }

    const tick = (time, deltaMs) => {
      const dt = Math.min(deltaMs, 50) / 1000 // a long pause must not fling bubbles
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i]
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
          bubbles[i] = makeBubble(width, height, false)
          continue
        }
        draw(b, x, y)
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
