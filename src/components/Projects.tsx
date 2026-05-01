import { useInView } from '../hooks'
import { PROJECTS } from '../data'
import type { Project } from '../types'

export default function Projects() {
  const [ref, visible] = useInView(0.06)

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <h2 className={`section-title ${visible ? 'visible' : ''}`}>
          <span className="num">03.</span> Projects
        </h2>

        <div className="projects-list">
          {PROJECTS.map((project, i) => (
            <ProjectItem
              key={project.title}
              project={project}
              visible={visible}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ProjectItemProps {
  project: Project
  visible: boolean
  delay: number
}

function ProjectItem({ project, visible, delay }: ProjectItemProps) {
  return (
    <div
      className={`project-item ${visible ? 'visible' : ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="project-left">
        <h3 className="pc-title">{project.title}</h3>
        <p className="pc-desc">{project.desc}</p>
        <ul className="tag-list">
          {project.tags.map(tag => (
            <li key={tag} className="tag">{tag}</li>
          ))}
        </ul>
      </div>

      <a href={project.href} className="project-arrow" aria-label={`Open ${project.title}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </a>
    </div>
  )
}
