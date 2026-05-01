import { useInView } from '../hooks'

export default function Contact() {
  const [ref, visible] = useInView(0.25)

  return (
    <section id="contact" className="section">
      <div className="container" ref={ref}>
        <h2 className={`section-title ${visible ? 'visible' : ''}`}>
          <span className="num">05.</span> Get In Touch
        </h2>

        <p className={`contact-intro ${visible ? 'visible' : ''}`}>
          I'm currently open to new opportunities. Whether it's a project,
          a question, or just a hello — feel free to reach out.
        </p>

        <a
          href="mailto:dev@example.com"
          className={`btn-primary contact-btn ${visible ? 'visible' : ''}`}
        >
          Say Hello
        </a>

        <div className={`social-row ${visible ? 'visible' : ''}`}>
          <a href="https://github.com"   target="_blank" rel="noreferrer" className="soc-link">GitHub</a>
          <span className="soc-dot">·</span>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="soc-link">LinkedIn</a>
          <span className="soc-dot">·</span>
          <a href="https://twitter.com"  target="_blank" rel="noreferrer" className="soc-link">Twitter</a>
        </div>
      </div>
    </section>
  )
}
