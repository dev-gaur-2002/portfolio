export interface Skill {
  name: string
  cat: string
}

export interface Project {
  title: string
  desc: string
  tags: string[]
  href: string
  featured?: boolean
}

export interface FitnessRecord {
  label: string
  value: string
  cat: string
  date: string
  note: string
}

export interface FitnessGoal {
  label: string
  pct: number
}
