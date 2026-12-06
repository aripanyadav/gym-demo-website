import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon'
import { brand, navIds, navLinks } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import './Navbar.css'

const BASE_URL = import.meta.env.BASE_URL

type Props = {
  onJoin: () => void
}

export default function Navbar({ onJoin }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(navIds)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const closeMenu = () => {
    setMenuOpen(false)
    window.setTimeout(() => toggleRef.current?.focus(), 0)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('is-locked')
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('is-locked')
    }
  }, [menuOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const timer = window.setTimeout(() => closeRef.current?.focus(), 90)
    return () => window.clearTimeout(timer)
  }, [menuOpen])

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <a className="brand" href={`${BASE_URL}#home`} aria-label="Forgehaus Fitness — back to top">
            <span className="brand__mark">
              <Icon name="zap" size={20} />
            </span>
            <span className="brand__text">
              FORGEHAUS
              <span>FITNESS</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.id}
                className={`nav__link${active === link.id ? ' is-active' : ''}`}
                href={`${BASE_URL}#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="nav__phone" href={brand.phoneHref}>
              <Icon name="phone" size={15} />
              <span>{brand.phone}</span>
            </a>
            <button type="button" className="btn btn--primary btn--sm nav__cta" onClick={onJoin}>
              Join Now
            </button>
            <button
              type="button"
              className="nav__toggle"
              ref={toggleRef}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container mobile__head">
          <a className="brand" href={`${BASE_URL}#home`} onClick={closeMenu}>
            <span className="brand__mark">
              <Icon name="zap" size={20} />
            </span>
            <span className="brand__text">
              FORGEHAUS
              <span>FITNESS</span>
            </span>
          </a>
          <button
            type="button"
            className="nav__toggle is-open-toggle"
            ref={closeRef}
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <nav className="container mobile__nav" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.id}
              className={`mobile__link${active === link.id ? ' is-active' : ''}`}
              href={`${BASE_URL}#${link.id}`}
              onClick={closeMenu}
            >
              <span>{link.label}</span>
              <Icon name="arrowUpRight" size={18} />
            </a>
          ))}
        </nav>

        <div className="container mobile__foot">
          <button
            type="button"
            className="btn btn--primary btn--block"
            onClick={() => {
              closeMenu()
              onJoin()
            }}
          >
            Join Now
            <Icon name="arrowRight" size={18} className="btn__icon" />
          </button>
          <a className="mobile__contact" href={brand.phoneHref}>
            <Icon name="phone" size={16} />
            {brand.phone}
          </a>
          <p>{brand.address}</p>
        </div>
      </div>
    </>
  )
}
