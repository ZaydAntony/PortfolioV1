import { useEffect, useRef, useState } from 'react'
import LogoMark from './LogoMark.jsx'

const LINKS = [
  ['about', '/', 'About'],
  ['projects', '/projects', 'Projects'],
  ['contact', '/contact', 'Contact me'],
]

export default function Nav({ route }) {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [route])

  // while open: Esc or a tap outside closes it
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onDown = (e) => {
      if (!navRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <nav ref={navRef}>
      <div className="wrap">
        <a className="logo" href="/" aria-label="Zayd, home"><LogoMark />zayd</a>
        <ul id="menu" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {LINKS.map(([id, href, label]) => (
            <li key={id}>
              <a href={href} aria-current={route === id || (id === 'projects' && route === 'project') ? 'page' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="navtoggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  )
}