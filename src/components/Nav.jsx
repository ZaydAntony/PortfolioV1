import LogoMark from './LogoMark.jsx'

const LINKS = [
  ['about', '/', 'About'],
  ['projects', '/projects', 'Projects'],
  ['contact', '/contact', 'Contact me'],
]

export default function Nav({ route }) {
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="/" aria-label="Zayd, home"><LogoMark />zayd</a>
        <ul id="menu">
          {LINKS.map(([id, href, label]) => (
            <li key={id}>
              <a href={href} aria-current={route === id || (id === 'projects' && route === 'project') ? 'page' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
