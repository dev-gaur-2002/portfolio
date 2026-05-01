import { useInView } from '../hooks'
import { SKILLS } from '../data'
import type { Skill } from '../types'

export default function Skills() {
  const [ref, visible] = useInView(0.08)

  return (
    <section id="skills" className="section">
      <div className="container" ref={ref}>
        <h2 className={`section-title ${visible ? 'visible' : ''}`}>
          <span className="num">02.</span> Tech Stack
        </h2>

        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <SkillItem
              key={skill.name}
              skill={skill}
              visible={visible}
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface SkillItemProps {
  skill: Skill
  visible: boolean
  delay: number
}

function SkillItem({ skill, visible, delay }: SkillItemProps) {
  return (
    <div
      className={`skill-item ${visible ? 'visible' : ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="sk-cat">{skill.cat}</span>
      <span className="sk-name">{skill.name}</span>
    </div>
  )
}
