import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { asset } from './asset'
import { Logo, ThemeToggle } from './components/Brand'
import {
  INSTAGRAM_PRINCIPAL,
  INSTAGRAM_STUDIO,
  filters,
  materials,
  philosophy,
  processSteps,
  projects,
  services,
  type Project,
  type ProjectCategory,
} from './data/content'

const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#stories', label: 'Site stories' },
  { href: '#studio', label: 'Studio' },
  { href: '#inquire', label: 'Inquire' },
]

function Navbar({ onInquire }: { onInquire: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="Swastik Architecture" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav id="site-nav" className={open ? 'nav-links open' : 'nav-links'}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href={INSTAGRAM_STUDIO} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <button className="btn btn-brass" type="button" onClick={onInquire}>
            Start a conversation
          </button>
        </nav>
        <div className="nav-tools">
          <ThemeToggle />
          <button
            className={open ? 'nav-toggle open' : 'nav-toggle'}
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-toggle-icon" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="nav-toggle-label">{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
    </header>
  )
}

const heroMedia = [
  asset('images/hero-facade.jpg'),
  asset('images/goyal.jpg'),
  asset('images/suite.jpg'),
  asset('images/villa.jpg'),
  asset('images/site-before.jpg'),
]

const heroSlides = projects.map((project, index) => ({
  index: project.index,
  title: project.title,
  category: project.typology,
  year: project.year,
  image: heroMedia[index] ?? project.cover,
  alt: project.gallery[0]?.alt ?? project.title,
}))

function Hero({ onInquire }: { onInquire: () => void }) {
  const rootRef = useRef<HTMLElement>(null)
  const shownRef = useRef(0)
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(false)
  const slide = heroSlides[active] ?? heroSlides[0]

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduced(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const slides = [...root.querySelectorAll<HTMLElement>('[data-hero-slide]')]
    const frames = [...root.querySelectorAll<HTMLElement>('[data-hero-frame]')]
    const cue = root.querySelector<HTMLElement>('[data-hero-cue]')
    const header = document.querySelector('.site-header')
    let raf = 0

    const apply = () => {
      raf = 0
      const rect = root.getBoundingClientRect()
      const headerH = header?.getBoundingClientRect().height ?? 0
      header?.classList.toggle('on-hero', rect.bottom > headerH + 1)

      if (reduced) {
        slides.forEach((item) => {
          item.style.clipPath = ''
        })
        frames.forEach((item) => {
          item.style.transform = ''
        })
        if (cue) cue.style.opacity = '0'
        return
      }

      const scrollable = Math.max(1, root.offsetHeight - window.innerHeight)
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable)
      const progress = scrolled / scrollable
      const count = slides.length
      const segments = Math.max(1, count - 1)

      slides.forEach((item, index) => {
        const frame = frames[index]
        const start = index === 0 ? 0 : (index - 1) / segments
        const end = index === count - 1 ? 1 : (index + 1) / segments
        const life = end === start ? 1 : Math.min(1, Math.max(0, (progress - start) / (end - start)))
        if (frame) {
          const scale = 1.06 - 0.05 * life
          const shift = -5 * life
          frame.style.transform = `translate3d(0, ${shift}%, 0) scale(${scale})`
        }
        if (index === 0) {
          item.style.clipPath = 'inset(0% 0 0 0)'
          return
        }
        const wipeStart = (index - 1) / segments
        const wipeEnd = index / segments
        const span = wipeEnd - wipeStart || 1
        const reveal = Math.min(1, Math.max(0, (progress - wipeStart) / span))
        item.style.clipPath = `inset(${((1 - reveal) * 100).toFixed(3)}% 0 0 0)`
      })

      let shown = 0
      for (let index = 1; index < count; index += 1) {
        const wipeStart = (index - 1) / segments
        const wipeEnd = index / segments
        const reveal = Math.min(1, Math.max(0, (progress - wipeStart) / (wipeEnd - wipeStart || 1)))
        if (reveal >= 0.55) shown = index
      }
      if (shown !== shownRef.current) {
        shownRef.current = shown
        setActive(shown)
      }
      if (cue) {
        const fade = progress <= 0.02 ? 1 : Math.max(0, 1 - (progress - 0.02) / 0.1)
        cue.style.opacity = String(fade)
      }
    }

    const request = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (raf) cancelAnimationFrame(raf)
      header?.classList.remove('on-hero')
    }
  }, [reduced])

  const goTo = (index: number) => {
    if (reduced) {
      shownRef.current = index
      setActive(index)
      return
    }
    const root = rootRef.current
    if (!root) return
    const scrollable = Math.max(0, root.offsetHeight - window.innerHeight)
    const progress = index / Math.max(1, heroSlides.length - 1)
    const top = window.scrollY + root.getBoundingClientRect().top + progress * scrollable
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <section className="hero-pin" id="top" ref={rootRef} aria-label="Featured projects">
        <div className="hero-stage">
          {heroSlides.map((item, index) => (
            <div
              className={index === active ? 'hero-slide is-active' : 'hero-slide'}
              data-hero-slide
              key={item.index}
              style={{ zIndex: index + 1 }}
            >
              <div className="hero-slide-frame" data-hero-frame>
                <img
                  src={item.image}
                  alt={item.alt}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </div>
            </div>
          ))}
          <div className="hero-scrim" />
          <div className="hero-copy">
            <h1 className="display">
              Transforming spaces.
              <br />
              <em>Elevating everyday living.</em>
            </h1>
            <div className="hero-project" key={slide.index} aria-live="polite">
              <p>
                {slide.category}
                <span>{slide.year}</span>
              </p>
              <strong>{slide.title}</strong>
            </div>
            <div className="hero-actions">
              <a className="btn btn-brass" href="#work">
                View selected work
              </a>
              <button className="btn btn-ghost" type="button" onClick={onInquire}>
                Message the studio
              </button>
            </div>
          </div>
          <p className="hero-count">
            <span>{slide.index}</span>
            <span aria-hidden="true"> / </span>
            <span>05</span>
          </p>
          <ol className="hero-rail">
            {heroSlides.map((item, index) => (
              <li key={item.index}>
                <button
                  type="button"
                  aria-current={index === active ? 'true' : undefined}
                  aria-label={`${item.index} ${item.title}`}
                  onClick={() => goTo(index)}
                >
                  <i />
                  {item.index}
                </button>
              </li>
            ))}
          </ol>
          <div className="hero-scroll-cue" data-hero-cue aria-hidden="true">
            <span>Scroll</span>
            <i />
          </div>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...philosophy, ...philosophy].map((line, index) => (
            <p key={`${line}-${index}`}>{line}</p>
          ))}
        </div>
      </div>
    </>
  )
}

const processFrames = [
  {
    src: asset('images/living.jpg'),
    alt: 'A finished living room, the kind of room a brief describes',
  },
  {
    src: asset('images/plan.jpg'),
    alt: 'A residential plan drawn by the studio',
  },
  {
    src: asset('images/site-before.jpg'),
    alt: 'Reinforcement on site before the finishes',
  },
  {
    src: asset('images/after.jpg'),
    alt: 'The finished interior at handover',
  },
]

function Process() {
  const [step, setStep] = useState(0)
  const current = processSteps[step]

  return (
    <section className="section paper" id="process">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Process</p>
            <h2 className="display">From the first drawing to the last joint.</h2>
          </div>
        </div>
        <div className="process-stage">
          <div className="process-visual" aria-hidden="true">
            {processFrames.map((frame, index) => (
              <div
                className="process-shot"
                key={frame.src}
                style={{
                  zIndex: index + 1,
                  clipPath: index <= step ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)',
                }}
              >
                <img src={frame.src} alt="" />
              </div>
            ))}
            {current ? <p className="process-visual-label">{current.index} · {current.title}</p> : null}
          </div>
          <div className="process-list">
            {processSteps.map((item, index) => (
              <button
                className="process-card"
                key={item.index}
                type="button"
                aria-pressed={step === index}
                onClick={() => setStep(index)}
              >
                <p className="eyebrow">{item.index}</p>
                <span className="process-title">{item.title}</span>
                <p>{item.copy}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Portfolio({ onOpen }: { onOpen: (project: Project) => void }) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const visible = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  )

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="display">Rooms, halls, and the work beneath them.</h2>
          </div>
          <p className="lede">
            Five studies drawn from the studio’s published projects and site stories.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              className="filter"
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="empty">No projects in this view.</p>
        ) : (
          <div className="project-grid">
            {visible.map((project) => (
              <button
                key={project.id}
                className="project-card"
                type="button"
                onClick={() => onOpen(project)}
              >
                <figure>
                  <img src={project.cover} alt="" />
                </figure>
                <figcaption>
                  <div>
                    <p className="project-index">{project.index}</p>
                    <h3>{project.title}</h3>
                    <p>
                      {project.subtitle} · {project.typology}
                    </p>
                  </div>
                  <span className="project-index">{project.year}</span>
                </figcaption>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const [active, setActive] = useState(0)
  const image = project.gallery[active] ?? project.gallery[0]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!image) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close project">
          ×
        </button>
        <div className="modal-gallery">
          <img src={image.src} alt={image.alt} />
          <div className="thumbs">
            {project.gallery.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-pressed={active === index}
                aria-label={item.alt}
                onClick={() => setActive(index)}
              >
                <img src={item.src} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div className="modal-copy">
          <p className="eyebrow">
            {project.index} · {project.year}
          </p>
          <h2 className="display" id="project-title">
            {project.title}
          </h2>
          <p className="lede">{project.summary}</p>
          <p style={{ marginTop: 16, color: 'var(--sand)' }}>{project.concept}</p>
          <dl className="specs">
            {project.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="eyebrow">Palette</p>
          <div className="palette">
            {project.palette.map((tone) => (
              <span key={tone.name} style={{ background: tone.hex }} title={tone.name} />
            ))}
          </div>
          <a className="btn btn-brass" href={INSTAGRAM_STUDIO} target="_blank" rel="noreferrer">
            Discuss this project
          </a>
        </div>
      </div>
    </div>
  )
}

function SiteStories() {
  const [split, setSplit] = useState(52)

  return (
    <section className="section" id="stories">
      <div className="wrap stories">
        <div>
          <p className="eyebrow">05 · Site stories</p>
          <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '12px 0 16px' }}>
            From dust to detail.
          </h2>
          <p className="lede">
            We could see it even when it was covered in dust. Now you can too.
          </p>
          <p className="note">
            From foundations to reinforcement, every detail matters — even the ones
            you’ll never see. Drag the handle to move from the reinforcement stage to
            a finished interior published by the studio.
          </p>
        </div>
        <div>
          <div className="compare" style={{ ['--split' as string]: `${split}%` }}>
            <img src={asset('images/site-before.jpg')} alt="Reinforcement laid out on a construction site" />
            <img
              className="compare-after"
              src={asset('images/living.jpg')}
              alt="Finished living room published by Swastik Architecture"
            />
            <div className="compare-handle">
              <span />
            </div>
            <div className="compare-labels">
              <span>Site stage</span>
              <span>Finished interior</span>
            </div>
            <label className="sr-only" htmlFor="compare-range">
              Reveal the finished interior
            </label>
            <input
              id="compare-range"
              type="range"
              min={4}
              max={96}
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
            />
          </div>
          <p className="note">
            The finished frame is the studio’s published living interior. The site
            frame shows reinforcement — the stage the studio describes before a room
            is handed over.
          </p>
        </div>
      </div>
    </section>
  )
}

function Materials() {
  const [active, setActive] = useState(0)
  const material = materials[active] ?? materials[0]

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Materiality</p>
            <h2 className="display">Where warmth meets sophistication.</h2>
          </div>
        </div>
        <div className="material-stage">
          <div className="material-photo">
            <img src={material.image} alt={`${material.name} study`} />
          </div>
          <div className="material-list">
            {materials.map((item, index) => (
              <button
                key={item.id}
                className="material-btn"
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <span className="swatch" style={{ background: item.swatch }} />
                <span>
                  <strong>{item.name}</strong>
                  <span>{item.note}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Inquiry() {
  const [name, setName] = useState('')
  const [kind, setKind] = useState('Residence')
  const [area, setArea] = useState('2,500 sq. ft. or similar')
  const [scope, setScope] = useState('Architecture, interiors, and construction')
  const [notes, setNotes] = useState('')
  const [status, setStatus] = useState('')

  const brief = [
    'Hello Swastik Architecture,',
    '',
    `Name: ${name || '—'}`,
    `Project: ${kind}`,
    `Approximate area: ${area}`,
    `Scope: ${scope}`,
    `Notes: ${notes || '—'}`,
    '',
    'I would like to discuss this with the studio.',
  ].join('\n')

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief)
      setStatus('Brief copied. Paste it into an Instagram message to the studio.')
    } catch {
      setStatus('Copy the brief below, then send it on Instagram.')
    }
  }

  return (
    <section className="section paper" id="inquire">
      <div className="wrap inquiry">
        <div>
          <p className="eyebrow">Inquire</p>
          <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: '12px 0 16px' }}>
            Begin with a message.
          </h2>
          <p className="lede">
            Consultations happen on Instagram. Prepare a short brief here, copy it,
            and send it to the studio.
          </p>
          <p className="note">
            <a href={INSTAGRAM_STUDIO} target="_blank" rel="noreferrer">
              instagram.com/swastikarchitecture
            </a>
          </p>
        </div>
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault()
            void copyBrief()
          }}
        >
          <label>
            Your name
            <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
          </label>
          <label>
            Project
            <select value={kind} onChange={(event) => setKind(event.target.value)}>
              <option>Residence</option>
              <option>Banquet or hospitality</option>
              <option>Interior renovation</option>
              <option>Turnkey villa</option>
            </select>
          </label>
          <label>
            Approximate area
            <select value={area} onChange={(event) => setArea(event.target.value)}>
              <option>Under 1,500 sq. ft.</option>
              <option>1,500–2,500 sq. ft.</option>
              <option>2,500 sq. ft. or similar</option>
              <option>Above 2,500 sq. ft.</option>
            </select>
          </label>
          <label>
            Scope
            <select value={scope} onChange={(event) => setScope(event.target.value)}>
              <option>Architecture</option>
              <option>Interiors</option>
              <option>Turnkey construction</option>
              <option>Architecture, interiors, and construction</option>
            </select>
          </label>
          <label>
            Notes
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="How the rooms should feel, and when you hope to begin."
            />
          </label>
          <div className="form-actions">
            <button className="btn btn-ink" type="submit">
              Copy brief
            </button>
            <a className="btn btn-brass" href={INSTAGRAM_STUDIO} target="_blank" rel="noreferrer">
              Open Instagram
            </a>
          </div>
          <p className="status" role="status">
            {status}
          </p>
          <pre className="brief">{brief}</pre>
        </form>
      </div>
    </section>
  )
}

export default function App() {
  const [active, setActive] = useState<Project | null>(null)

  function openInquiry() {
    document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Navbar onInquire={openInquiry} />
      <main>
        <Hero onInquire={openInquiry} />

        <section className="section" id="studio">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">The studio</p>
                <h2 className="display">Designed with vision. Built with precision.</h2>
              </div>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.index}>
                  <p className="eyebrow">{service.index}</p>
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Portfolio onOpen={setActive} />
        <SiteStories />

        <section className="section paper">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Process</p>
                <h2 className="display">From the first drawing to the last joint.</h2>
              </div>
            </div>
            <div className="process-grid">
              {processSteps.map((step) => (
                <article className="process-card" key={step.index}>
                  <p className="eyebrow">{step.index}</p>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Materials />

        <section className="section">
          <div className="wrap principal">
            <figure className="principal-photo">
              <img src={asset('images/suite.jpg')} alt="Master suite published by Swastik Architecture" />
            </figure>
            <div>
              <p className="eyebrow">Principal</p>
              <h2 className="display" style={{ fontSize: 'clamp(42px, 5vw, 68px)', marginTop: 10 }}>
                Ar. Pavitar
              </h2>
              <p className="lede" style={{ marginTop: 12 }}>
                Architectural designer. Swastik Architecture is an architecture and
                interior design studio for residential, commercial, and renovation work.
              </p>
              <p className="quote">Where warmth meets sophistication.</p>
              <div className="hero-actions">
                <a className="btn btn-ghost" href={INSTAGRAM_PRINCIPAL} target="_blank" rel="noreferrer">
                  @p_avitar_
                </a>
                <a className="btn btn-brass" href={INSTAGRAM_STUDIO} target="_blank" rel="noreferrer">
                  @swastikarchitecture
                </a>
              </div>
            </div>
          </div>
        </section>

        <Inquiry />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <div>
            <a className="brand" href="#top" aria-label="Swastik Architecture">
              <Logo className="logo logo-footer" />
            </a>
            <p style={{ marginTop: 12 }}>Transforming spaces. Elevating everyday living.</p>
          </div>
          <p>
            <a href={INSTAGRAM_STUDIO} target="_blank" rel="noreferrer">
              Instagram · @swastikarchitecture
            </a>
            <br />
            <a href={INSTAGRAM_PRINCIPAL} target="_blank" rel="noreferrer">
              Ar. Pavitar · @p_avitar_
            </a>
          </p>
        </div>
      </footer>

      {active ? <ProjectModal project={active} onClose={() => setActive(null)} /> : null}
    </>
  )
}
