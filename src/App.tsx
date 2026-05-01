import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

/* ── Hooks ─────────────────────────────────────────────────── */
function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    const h = () => setY(window.scrollY)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  return y
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible] as const
}

function useTypingEffect(texts: string[]) {
  const [display, setDisplay] = useState('')
  const s = useRef({ idx: 0, char: 0, deleting: false })
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      const { idx, char, deleting } = s.current
      const cur = texts[idx]
      if (!deleting) {
        s.current.char = char + 1
        setDisplay(cur.slice(0, char + 1))
        if (char + 1 === cur.length) { s.current.deleting = true; t = setTimeout(tick, 2400) }
        else t = setTimeout(tick, 80)
      } else {
        s.current.char = char - 1
        setDisplay(cur.slice(0, char - 1))
        if (char - 1 === 0) {
          s.current.deleting = false
          s.current.idx = (idx + 1) % texts.length
          t = setTimeout(tick, 400)
        } else t = setTimeout(tick, 40)
      }
    }
    t = setTimeout(tick, 800)
    return () => clearTimeout(t)
  }, [texts])
  return display
}

/* ── Data ──────────────────────────────────────────────────── */
const SKILLS = [
  { name: 'TypeScript', cat: 'Language' }, { name: 'Python',     cat: 'Language' },
  { name: 'Go',         cat: 'Language' }, { name: 'Rust',       cat: 'Language' },
  { name: 'React',      cat: 'Frontend' }, { name: 'Node.js',    cat: 'Backend'  },
  { name: 'PostgreSQL', cat: 'Database' }, { name: 'Redis',      cat: 'Database' },
  { name: 'Docker',     cat: 'DevOps'   }, { name: 'Kubernetes', cat: 'DevOps'   },
  { name: 'AWS',        cat: 'Cloud'    }, { name: 'GraphQL',    cat: 'API'      },
]

const PROJECTS = [
  {
    title: 'Distributed Cache',
    desc: 'High-performance distributed caching layer built with Go, supporting consistent hashing and automatic failover across nodes.',
    tags: ['Go', 'Redis', 'gRPC'], href: '#', featured: true,
  },
  {
    title: 'Real-Time Analytics',
    desc: 'Event-driven analytics pipeline processing millions of events per second using Apache Kafka and ClickHouse.',
    tags: ['Python', 'Kafka', 'ClickHouse'], href: '#', featured: false,
  },
  {
    title: 'DevOps Platform',
    desc: 'Internal developer platform automating infrastructure provisioning with Kubernetes operators and GitOps workflows.',
    tags: ['Kubernetes', 'Terraform', 'ArgoCD'], href: '#', featured: false,
  },
]

const FITNESS = [
  { label: 'Squat PR',    value: '180kg', cat: 'Strength',  date: '2025.03', note: 'Competition depth — raw' },
  { label: 'Deadlift PR', value: '220kg', cat: 'Strength',  date: '2025.02', note: 'Conventional, double overhand' },
  { label: 'Bench PR',    value: '120kg', cat: 'Strength',  date: '2025.01', note: 'Paused at chest, comp form' },
  { label: '5K Best',     value: '23:45', cat: 'Endurance', date: '2024.11', note: 'Morning track session' },
]

const FITNESS_GOALS = [
  { label: 'Squat 200kg',       pct: 90 },
  { label: 'Deadlift 250kg',    pct: 88 },
  { label: 'Bench 140kg',       pct: 86 },
  { label: 'Half Marathon',     pct: 45 },
]

const TYPING_TEXTS = [
  'Software Engineer',
  'Full Stack Developer',
  'Systems Architect',
  'Open Source Contributor',
]

const NAV = ['home', 'about', 'skills', 'projects', 'fitness', 'contact']

/* ── App ───────────────────────────────────────────────────── */
export default function App() {
  const scrollY = useScrollY()
  const typing  = useTypingEffect(TYPING_TEXTS)
  const [active,   setActive]   = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const [aboutRef,   aboutV]   = useInView(0.15)
  const [skillsRef,  skillsV]  = useInView(0.08)
  const [projRef,    projV]    = useInView(0.06)
  const [fitRef,     fitV]     = useInView(0.06)
  const [contactRef, contactV] = useInView(0.25)

  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  const heroOpacity = Math.max(0, 1 - scrollY / 500)

  return (
    <div className="app">

      {/* ── Navbar ── */}
      <nav className={`navbar ${scrollY > 40 ? 'scrolled' : ''}`}>
        <button className="nav-logo" onClick={() => scrollTo('home')}>
          <span className="bracket">&lt;</span>DG<span className="bracket">/&gt;</span>
        </button>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {NAV.map(id => (
            <li key={id}>
              <button
                className={`nav-item ${active === id ? 'active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                {id}
              </button>
            </li>
          ))}
        </ul>
        <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(m => !m)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {/* ── Hero ── */}
      <section id="home" className="hero">
        <div className="hero-orb orb-violet" style={{ transform: `translateY(${scrollY * 0.18}px)` }} />
        <div className="hero-orb orb-cyan"   style={{ transform: `translateY(${scrollY * 0.12}px)` }} />
        <div
          className="hero-content"
          style={{ transform: `translateY(${scrollY * 0.35}px)`, opacity: heroOpacity }}
        >
          <p className="hero-eyebrow">Hello, World!</p>
          <h1 className="hero-name">Dev <span className="gradient-text">Gaur</span></h1>
          <p className="hero-role">
            <span className="ps1">$ </span>
            <span>{typing}</span>
            <span className="blink-cursor">|</span>
          </p>
          <p className="hero-bio">Fitness enthusiast who codes</p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => scrollTo('projects')}>View My Work</button>
            <button className="btn-ghost"   onClick={() => scrollTo('contact')}>Contact Me</button>
          </div>
        </div>
        <div className="scroll-hint" style={{ opacity: Math.max(0, 1 - scrollY / 150) }}>
          <span className="scroll-label">scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="section">
        <div className="container" ref={aboutRef}>
          <h2 className={`section-title ${aboutV ? 'visible' : ''}`}>
            <span className="num">01.</span> About Me
          </h2>
          <div className={`about-layout ${aboutV ? 'visible' : ''}`}>
            <div className="about-text">
              <p>Software engineer passionate about building scalable, high-performance systems. Work spans backend infrastructure, distributed systems, and full-stack web development.</p>
              <p>Thrive at the intersection of elegant architecture and practical engineering — writing code that's readable and resilient. Fitness enthusiast who lifts heavy and runs far.</p>
              <div className="about-stats">
                <div className="stat"><span className="stat-val">3+</span><span className="stat-key">Years Experience</span></div>
                <div className="stat"><span className="stat-val">20+</span><span className="stat-key">Projects Shipped</span></div>
                <div className="stat"><span className="stat-val">10+</span><span className="stat-key">Technologies</span></div>
              </div>
            </div>
            <div className="terminal-card">
              <div className="term-bar">
                <span className="dot dot-r" /><span className="dot dot-y" /><span className="dot dot-g" />
                <span className="term-title">dev@portfolio ~ bash</span>
              </div>
              <div className="term-body">
                <p className="tl"><span className="ps1">➜ </span><span className="cmd">whoami</span></p>
                <p className="tl out">dev_gaur</p>
                <p className="tl"><span className="ps1">➜ </span><span className="cmd">cat profile.json</span></p>
                <p className="tl out">{'{'}</p>
                <p className="tl out ind">"role": "Software Engineer",</p>
                <p className="tl out ind">"location": "India",</p>
                <p className="tl out ind">"interests": ["systems", "fitness"],</p>
                <p className="tl out ind hi">"status": "open to work"</p>
                <p className="tl out">{'}'}</p>
                <p className="tl"><span className="ps1">➜ </span><span className="blink-cursor">|</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="section">
        <div className="container" ref={skillsRef}>
          <h2 className={`section-title ${skillsV ? 'visible' : ''}`}>
            <span className="num">02.</span> Tech Stack
          </h2>
          <div className="skills-grid">
            {SKILLS.map((sk, i) => (
              <div key={sk.name} className={`skill-item ${skillsV ? 'visible' : ''}`} style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="sk-cat">{sk.cat}</span>
                <span className="sk-name">{sk.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section id="projects" className="section">
        <div className="container" ref={projRef}>
          <h2 className={`section-title ${projV ? 'visible' : ''}`}>
            <span className="num">03.</span> Projects
          </h2>
          <div className="projects-list">
            {PROJECTS.map((p, i) => (
              <div key={p.title} className={`project-item ${projV ? 'visible' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="project-left">
                  <h3 className="pc-title">{p.title}</h3>
                  <p className="pc-desc">{p.desc}</p>
                  <ul className="tag-list">
                    {p.tags.map(t => <li key={t} className="tag">{t}</li>)}
                  </ul>
                </div>
                <a href={p.href} className="project-arrow" aria-label={`Open ${p.title}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fitness ── */}
      <section id="fitness" className="section">
        <div className="container" ref={fitRef}>
          <h2 className={`section-title ${fitV ? 'visible' : ''}`}>
            <span className="num">04.</span> Fitness
          </h2>
          <div className="fit-grid">
            {FITNESS.map((f, i) => (
              <div key={f.label} className={`fit-card ${fitV ? 'visible' : ''}`} style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="fit-card-top">
                  <span className="fit-cat">{f.cat}</span>
                  <span className="fit-date">{f.date}</span>
                </div>
                <div className="fit-value">{f.value}</div>
                <p className="fit-label">{f.label}</p>
                <p className="fit-note">{f.note}</p>
              </div>
            ))}
          </div>

          <div className={`fit-goals ${fitV ? 'visible' : ''}`}>
            <p className="goals-heading">Current Targets</p>
            {FITNESS_GOALS.map(g => (
              <div key={g.label} className="goal-row">
                <span className="goal-label">{g.label}</span>
                <div className="goal-track">
                  <div className="goal-fill" style={{ width: `${g.pct}%` }} />
                </div>
                <span className="goal-pct">{g.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="section">
        <div className="container" ref={contactRef}>
          <h2 className={`section-title ${contactV ? 'visible' : ''}`}>
            <span className="num">05.</span> Get In Touch
          </h2>
          <p className={`contact-intro ${contactV ? 'visible' : ''}`}>
            I'm currently open to new opportunities. Whether it's a project,
            a question, or just a hello — feel free to reach out.
          </p>
          <a href="mailto:dev@example.com" className={`btn-primary contact-btn ${contactV ? 'visible' : ''}`}>
            Say Hello
          </a>
          <div className={`social-row ${contactV ? 'visible' : ''}`}>
            <a href="https://github.com"   target="_blank" rel="noreferrer" className="soc-link">GitHub</a>
            <span className="soc-dot">·</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="soc-link">LinkedIn</a>
            <span className="soc-dot">·</span>
            <a href="https://twitter.com"  target="_blank" rel="noreferrer" className="soc-link">Twitter</a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <span className="footer-logo">
          <span className="bracket">&lt;</span>DG<span className="bracket">/&gt;</span>
        </span>
        <span className="footer-copy">Built with React &amp; Vite · 2025</span>
      </footer>

    </div>
  )
}
