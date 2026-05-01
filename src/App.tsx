import { useCallback, useEffect, useState } from 'react'

import { useScrollY } from './hooks'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Skills   from './components/Skills'
import Projects from './components/Projects'
import Fitness  from './components/Fitness'
import Contact  from './components/Contact'
import Footer   from './components/Footer'

import './App.css'

export default function App() {
  const scrollY = useScrollY()
  const [active,   setActive]   = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  // Track which section is in view to highlight the active nav item
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  return (
    <div className="app">
      <Navbar
        active={active}
        scrollY={scrollY}
        menuOpen={menuOpen}
        onNavClick={scrollTo}
        onMenuToggle={() => setMenuOpen(open => !open)}
      />
      <Hero     scrollY={scrollY} onScrollTo={scrollTo} />
      <About    />
      <Skills   />
      <Projects />
      <Fitness  />
      <Contact  />
      <Footer   />
    </div>
  )
}
