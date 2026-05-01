import type { FitnessGoal, FitnessRecord, Project, Skill } from './types'

export const NAV = ['home', 'about', 'skills', 'projects', 'fitness', 'contact'] as const

export const TYPING_TEXTS = [
  'Software Engineer',
  'Full Stack Developer',
  'Systems Architect',
  'Open Source Contributor',
]

export const SKILLS: Skill[] = [
  { name: 'TypeScript', cat: 'Language' }, { name: 'Python',     cat: 'Language' },
  { name: 'Go',         cat: 'Language' }, { name: 'Rust',       cat: 'Language' },
  { name: 'React',      cat: 'Frontend' }, { name: 'Node.js',    cat: 'Backend'  },
  { name: 'PostgreSQL', cat: 'Database' }, { name: 'Redis',      cat: 'Database' },
  { name: 'Docker',     cat: 'DevOps'   }, { name: 'Kubernetes', cat: 'DevOps'   },
  { name: 'AWS',        cat: 'Cloud'    }, { name: 'GraphQL',    cat: 'API'      },
]

export const PROJECTS: Project[] = [
  {
    title: 'Distributed Cache',
    desc: 'High-performance distributed caching layer built with Go, supporting consistent hashing and automatic failover across nodes.',
    tags: ['Go', 'Redis', 'gRPC'],
    href: '#',
    featured: true,
  },
  {
    title: 'Real-Time Analytics',
    desc: 'Event-driven analytics pipeline processing millions of events per second using Apache Kafka and ClickHouse.',
    tags: ['Python', 'Kafka', 'ClickHouse'],
    href: '#',
  },
  {
    title: 'DevOps Platform',
    desc: 'Internal developer platform automating infrastructure provisioning with Kubernetes operators and GitOps workflows.',
    tags: ['Kubernetes', 'Terraform', 'ArgoCD'],
    href: '#',
  },
]

export const FITNESS: FitnessRecord[] = [
  { label: 'Squat PR',    value: '180kg', cat: 'Strength',  date: '2025.03', note: 'Competition depth — raw' },
  { label: 'Deadlift PR', value: '220kg', cat: 'Strength',  date: '2025.02', note: 'Conventional, double overhand' },
  { label: 'Bench PR',    value: '120kg', cat: 'Strength',  date: '2025.01', note: 'Paused at chest, comp form' },
  { label: '5K Best',     value: '23:45', cat: 'Endurance', date: '2024.11', note: 'Morning track session' },
]

export const FITNESS_GOALS: FitnessGoal[] = [
  { label: 'Squat 200kg',    pct: 90 },
  { label: 'Deadlift 250kg', pct: 88 },
  { label: 'Bench 140kg',    pct: 86 },
  { label: 'Half Marathon',  pct: 45 },
]
