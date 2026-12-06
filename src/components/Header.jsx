import { useState } from 'react'

function Header({ language, text }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const changeLanguage = (code) => window.location.assign(`/${code}/`)

  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label={text.start}>
        <span className="brand-mark">M</span>
        <span>{text.name}<br /><b>{text.role}</b></span>
      </a>

      <button className="menu-button" type="button" aria-label={text.menuLabel} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? '×' : '☰'}
      </button>

      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#about" onClick={closeMenu}>{text.nav[0]}</a>
        <a href="#experience" onClick={closeMenu}>{text.nav[1]}</a>
        <a href="#projects" onClick={closeMenu}>{text.nav[2]}</a>
        <a className="nav-contact" href="#contacts" onClick={closeMenu}>{text.nav[3]}</a>
        <div className="language-switch" aria-label="Language">
          {['ua', 'ru', 'en'].map((code) => (
            <button key={code} type="button" className={language === code ? 'active' : ''} onClick={() => changeLanguage(code)}>{code.toUpperCase()}</button>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Header
