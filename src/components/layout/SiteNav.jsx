import { Link, useLocation } from 'react-router'
import { SHOW_PLAYGROUND } from '../../lib/content'
import ResumeLink from './ResumeLink'

const LINKS = [
  ['Work', '/#work', '/work/'],
  ...(SHOW_PLAYGROUND ? [['Playground', '/playground', '/playground']] : []),
  ['About', '/about', '/about'],
]

// The main links. linkClass styles each one, and onNavigate runs when one is followed.
function SiteNav({ className, linkClass, onNavigate }) {
  const { pathname } = useLocation()
  const current = (section) => {
    if (pathname === section) return 'page'
    return pathname.startsWith(section) ? 'true' : undefined
  }
  const style = `nav-link ${linkClass}`
  return (
    <nav aria-label="Main" className={className}>
      {LINKS.map(([name, to, section]) => (
        <Link key={name} to={to} aria-current={current(section)} onClick={onNavigate} className={style}>{name}</Link>
      ))}
      <ResumeLink className={style}>Résumé</ResumeLink>
    </nav>
  )
}

export default SiteNav
