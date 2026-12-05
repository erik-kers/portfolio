import { Link } from '@tanstack/react-router'
import ThemeSelect from '@/components/ThemeSelect'

export default function Navigation() {
  return (
    <nav className="nfo-nav" aria-label="Main navigation">
      <ul>
        <li><Link to="/" activeOptions={{ exact: true }}>About</Link></li>
        <li><Link to="/resume">Résumé</Link></li>
        <li><Link to="/projects">Projects</Link></li>
      </ul>
      <ThemeSelect />
    </nav>
  )
}
