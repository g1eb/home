import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { faGithub, faLinkedinIn, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import Background from './Background.jsx'
import Thumb from './Thumb.jsx'
import profilePhoto from './assets/profile.jpg'
import { profile, projects, teaching, publications } from './data.js'

const socials = [
  { name: 'GitHub', url: profile.github, icon: faGithub },
  { name: 'LinkedIn', url: profile.linkedin, icon: faLinkedinIn },
  { name: 'X', url: profile.x, icon: faXTwitter },
]

// Font Awesome describes an icon as [width, height, ligatures, unicode, path].
function BrandIcon({ icon }) {
  const [width, height, , , path] = icon.icon
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      <path d={path} fill="currentColor" />
    </svg>
  )
}

function Socials({ className = '' }) {
  return (
    <ul className={`social ${className}`}>
      {socials.map(({ name, url, icon }) => (
        <li key={name}>
          <a href={url} title={url} aria-label={`${name}: ${url}`} target="_blank" rel="noreferrer">
            <BrandIcon icon={icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.hero__photo', { scale: 0.6, opacity: 0, duration: 0.9 }, 0.1)
        .from('.hero__line span', { yPercent: 110, duration: 1.1, stagger: 0.09 }, 0.15)
        .from('.hero__rest', { opacity: 0, y: 16, duration: 0.9 }, 0.55)
    }, ref)
    return () => ctx.revert()
  }, [])

  const [first, last] = profile.name.split(' ')
  return (
    <header className="hero" ref={ref}>
      <nav className="nav" aria-label="Sections">
        <a className="nav__home" href="#top">@{profile.handle}</a>
        <div className="nav__links">
          <a className="nav__extra" href="#projects">Projects</a>
          <a className="nav__extra" href="#teaching">Teaching</a>
          <a className="nav__extra" href="#publications">Publications</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <div className="hero__body">
        <div className="hero__id">
          <img className="hero__photo" src={profilePhoto} alt={`Portrait of ${profile.name}`} width="480" height="480" />
          <h1 className="hero__name" aria-label={profile.name}>
            <span className="hero__line" aria-hidden="true"><span>{first}</span></span>
            <span className="hero__line" aria-hidden="true"><span>{last}</span></span>
          </h1>
        </div>
        <div className="hero__rest">
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__bio">{profile.bio}</p>
          <Socials />
          <div className="hero__actions">
            <a className="btn btn--solid" href="#projects">See projects</a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </div>
      </div>
    </header>
  )
}

function Card({ project }) {
  const { title, year, description, tags, thumb, image, demo, demoLabel, repo } = project
  const primary = demo || repo
  return (
    <article className="card">
      <div className="card__inner">
        <Thumb kind={thumb} image={image} title={title} />
        <div className="card__text">
          <div className="card__head">
            <h3 className="card__title">
              <a className="card__link" href={primary} target="_blank" rel="noreferrer">{title}</a>
            </h3>
            <span className="card__year">{year}</span>
          </div>
          <p className="card__desc">{description}</p>
          <div className="card__foot">
            <span className="card__tags">{tags.join(', ')}</span>
            <span className="card__links">
              {demo && <span className="card__live">{demoLabel || 'Live demo'}</span>}
              {demo && repo && (
                <a className="card__code" href={repo} target="_blank" rel="noreferrer">Code</a>
              )}
              {!demo && <span className="card__live card__live--code">Code on GitHub</span>}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

function Projects() {
  const grid = useRef(null)

  // Flashlight on the cards. Every card gets the pointer position in its own
  // coordinates, so one beam lights whichever cards it falls across. It
  // tracks the pointer anywhere on the page, and while scrolling, so the
  // light reaches a card before the pointer does.
  useEffect(() => {
    const el = grid.current
    let frame = 0
    let point = null
    const paint = () => {
      frame = 0
      for (const card of el.children) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--x', `${point.x - r.left}px`)
        card.style.setProperty('--y', `${point.y - r.top}px`)
      }
    }
    const schedule = () => {
      if (point && !frame) frame = requestAnimationFrame(paint)
    }
    const onMove = (e) => {
      if (e.pointerType === 'touch') return
      point = { x: e.clientX, y: e.clientY }
      schedule()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <h2 className="section__title" id="projects-title">Side projects</h2>
      <div className="grid" ref={grid}>
        {projects.map((p) => <Card key={p.title} project={p} />)}
        <article className="card card--more">
          <div className="card__inner">
            <div className="card__text">
              <h3 className="card__title card__title--more">
                <a className="card__link" href={profile.github} target="_blank" rel="noreferrer">Everything else is on GitHub</a>
              </h3>
              <p className="card__desc">Research tools, experiments, course material and the older things that did not make this page.</p>
              <span className="card__live card__live--code">github.com/{profile.handle}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function Teaching() {
  return (
    <section className="section" id="teaching" aria-labelledby="teaching-title">
      <h2 className="section__title" id="teaching-title">Teaching</h2>
      <ul className="rows">
        {teaching.map((t) => (
          <li className="row" key={t.school}>
            <div className="row__when">{t.when}</div>
            <div className="row__main">
              <h3 className="row__title">{t.school}</h3>
              {t.courses.map((c) => <p className="row__course" key={c}>{c}</p>)}
              <p className="row__note">{t.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Publications() {
  return (
    <section className="section" id="publications" aria-labelledby="publications-title">
      <h2 className="section__title" id="publications-title">Publications</h2>
      <ul className="rows">
        {publications.map((p) => (
          <li className="row row--tight" key={p.title}>
            <div className="row__when">{p.year}</div>
            <div className="row__main">
              <h3 className="row__title row__title--pub">
                {p.url ? <a href={p.url} target="_blank" rel="noreferrer">{p.title}</a> : p.title}
              </h3>
              <p className="row__note">{p.venue}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="section__more">
        Citations and the full list of research articles is on <a href={profile.scholar} target="_blank" rel="noreferrer">Google Scholar</a>
      </p>
    </section>
  )
}

function Contact() {
  return (
    <footer className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 className="section__title" id="contact-title">Get in touch</h2>
      <a className="contact__mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <p className="contact__more">
        All code lives on <a href={profile.github} target="_blank" rel="noreferrer">github.com/{profile.handle}</a>
      </p>
      <Socials />
    </footer>
  )
}

// A round button in the bottom right corner that appears once the visitor has
// scrolled past most of the first screen, and scrolls back to the top.
function ToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const check = () => setShown(window.scrollY > window.innerHeight * 0.6)
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [])

  const toTop = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      className={`totop${shown ? ' totop--shown' : ''}`}
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export default function App() {
  return (
    <div className="page" id="top">
      <Background />
      <div className="wrap">
        <Hero />
        <main>
          <Projects />
          <Teaching />
          <Publications />
        </main>
        <Contact />
      </div>
      <ToTop />
    </div>
  )
}
