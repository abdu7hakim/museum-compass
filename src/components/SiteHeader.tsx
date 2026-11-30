import { useState } from 'react'
import { ClipboardList, Home, Landmark, Menu, Presentation, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const primaryLinks = [
  { label: 'Bosh sahifa', to: '/' },
  { label: 'Muzeylar', to: '/museums' },
  { label: 'Taqdimotlar', to: '/presentations' },
  { label: 'Topshiriqlar', to: '/assignments' },
  { label: 'Haftalik materiallar', to: '/weekly-materials' },
  { label: 'Videolar', to: '/videos' },
  { label: 'Kahoot testlari', to: '/kahoot-tests' },
]

const mobileLinks = [
  { label: 'Bosh sahifa', to: '/', Icon: Home },
  { label: 'Muzeylar', to: '/museums', Icon: Landmark },
  { label: 'Taqdimotlar', to: '/presentations', Icon: Presentation },
  { label: 'Topshiriqlar', to: '/assignments', Icon: ClipboardList },
]

const additionalLinks = primaryLinks.slice(4)

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="utility-bar">
        <span>Kuzatish, o‘rganish va kashf etish maskani</span>
      </div>
      <div className="nav-wrap">
        <Link className="brand-lockup" to="/" aria-label="Muzey Kompas bosh sahifasi">
          <span className="brand-mark" aria-hidden="true"><Landmark size={26} strokeWidth={1.35} /></span>
          <span className="brand-name">Muzey Kompas<span>Abadiy meros</span></span>
        </Link>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
          aria-controls="mobile-additional-nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className="main-nav" aria-label="Asosiy menyu">
          {primaryLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenuOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <nav
        id="mobile-additional-nav"
        className={`mobile-additional-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Qo‘shimcha sahifalar"
        aria-hidden={!menuOpen}
      >
        {additionalLinks.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <nav className="mobile-bottom-nav" aria-label="Asosiy bo‘limlar">
        {mobileLinks.map(({ label, to, Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
