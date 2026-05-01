import { NAV } from '../data'

interface Props {
  active: string
  scrollY: number
  menuOpen: boolean
  onNavClick: (id: string) => void
  onMenuToggle: () => void
}

export default function Navbar({ active, scrollY, menuOpen, onNavClick, onMenuToggle }: Props) {
  return (
    <nav className={`navbar ${scrollY > 40 ? 'scrolled' : ''}`}>
      <button className="nav-logo" onClick={() => onNavClick('home')}>
        <span className="bracket">&lt;</span>DG<span className="bracket">/&gt;</span>
      </button>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {NAV.map(id => (
          <li key={id}>
            <button
              className={`nav-item ${active === id ? 'active' : ''}`}
              onClick={() => onNavClick(id)}
            >
              {id}
            </button>
          </li>
        ))}
      </ul>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={onMenuToggle}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
