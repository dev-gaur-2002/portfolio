import { useTypingEffect } from '../hooks'
import { TYPING_TEXTS } from '../data'

interface Props {
  scrollY: number
  onScrollTo: (id: string) => void
}

export default function Hero({ scrollY, onScrollTo }: Props) {
  const typing = useTypingEffect(TYPING_TEXTS)
  const heroOpacity = Math.max(0, 1 - scrollY / 500)

  return (
    <section id="home" className="hero">
      <div
        className="hero-orb orb-violet"
        style={{ transform: `translateY(${scrollY * 0.18}px)` }}
      />
      <div
        className="hero-orb orb-cyan"
        style={{ transform: `translateY(${scrollY * 0.12}px)` }}
      />

      <div
        className="hero-content"
        style={{
          transform: `translateY(${scrollY * 0.35}px)`,
          opacity: heroOpacity,
        }}
      >
        <p className="hero-eyebrow">Hello, World!</p>
        <h1 className="hero-name">
          Dev <span className="gradient-text">Gaur</span>
        </h1>
        <p className="hero-role">
          <span className="ps1">$ </span>
          <span>{typing}</span>
          <span className="blink-cursor">|</span>
        </p>
        <p className="hero-bio">Fitness enthusiast who codes</p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={() => onScrollTo('projects')}>
            View My Work
          </button>
          <button className="btn-ghost" onClick={() => onScrollTo('contact')}>
            Contact Me
          </button>
        </div>
      </div>

      <div
        className="scroll-hint"
        style={{ opacity: Math.max(0, 1 - scrollY / 150) }}
      >
        <span className="scroll-label">scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
