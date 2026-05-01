import { useInView } from '../hooks'
import { FITNESS, FITNESS_GOALS } from '../data'
import type { FitnessGoal, FitnessRecord } from '../types'

export default function Fitness() {
  const [ref, visible] = useInView(0.06)

  return (
    <section id="fitness" className="section">
      <div className="container" ref={ref}>
        <h2 className={`section-title ${visible ? 'visible' : ''}`}>
          <span className="num">04.</span> Fitness
        </h2>

        <div className="fit-grid">
          {FITNESS.map((record, i) => (
            <AchievementCard
              key={record.label}
              record={record}
              visible={visible}
              delay={i * 0.08}
            />
          ))}
        </div>

        <GoalsTable goals={FITNESS_GOALS} visible={visible} />
      </div>
    </section>
  )
}

interface AchievementCardProps {
  record: FitnessRecord
  visible: boolean
  delay: number
}

function AchievementCard({ record, visible, delay }: AchievementCardProps) {
  return (
    <div
      className={`fit-card ${visible ? 'visible' : ''}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="fit-card-top">
        <span className="fit-cat">{record.cat}</span>
        <span className="fit-date">{record.date}</span>
      </div>
      <div className="fit-value">{record.value}</div>
      <p className="fit-label">{record.label}</p>
      <p className="fit-note">{record.note}</p>
    </div>
  )
}

interface GoalsTableProps {
  goals: FitnessGoal[]
  visible: boolean
}

function GoalsTable({ goals, visible }: GoalsTableProps) {
  return (
    <div className={`fit-goals ${visible ? 'visible' : ''}`}>
      <p className="goals-heading">Current Targets</p>
      {goals.map(goal => (
        <GoalRow key={goal.label} goal={goal} />
      ))}
    </div>
  )
}

function GoalRow({ goal }: { goal: FitnessGoal }) {
  return (
    <div className="goal-row">
      <span className="goal-label">{goal.label}</span>
      <div className="goal-track">
        <div className="goal-fill" style={{ width: `${goal.pct}%` }} />
      </div>
      <span className="goal-pct">{goal.pct}%</span>
    </div>
  )
}
