import { useInView } from '../hooks'

export default function About() {
  const [ref, visible] = useInView(0.15)

  return (
    <section id="about" className="section">
      <div className="container" ref={ref}>
        <h2 className={`section-title ${visible ? 'visible' : ''}`}>
          <span className="num">01.</span> About Me
        </h2>

        <div className={`about-layout ${visible ? 'visible' : ''}`}>
          <div className="about-text">
            <p>
              Software engineer passionate about building scalable, high-performance
              systems. Work spans backend infrastructure, distributed systems, and
              full-stack web development.
            </p>
            <p>
              Thrive at the intersection of elegant architecture and practical
              engineering — writing code that's readable and resilient. Fitness
              enthusiast who lifts heavy and runs far.
            </p>

            <div className="about-stats">
              <div className="stat">
                <span className="stat-val">3+</span>
                <span className="stat-key">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-val">20+</span>
                <span className="stat-key">Projects Shipped</span>
              </div>
              <div className="stat">
                <span className="stat-val">10+</span>
                <span className="stat-key">Technologies</span>
              </div>
            </div>
          </div>

          <TerminalCard />
        </div>
      </div>
    </section>
  )
}

function TerminalCard() {
  return (
    <div className="terminal-card">
      <div className="term-bar">
        <span className="dot dot-r" />
        <span className="dot dot-y" />
        <span className="dot dot-g" />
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
  )
}
