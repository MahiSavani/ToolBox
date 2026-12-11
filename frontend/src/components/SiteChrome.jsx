import { useState } from 'react'
import { AtSign, Menu, Moon, Sun, WandSparkles, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner mx-auto w-full max-w-[1180px]">
        <Link className="brand" to="/" aria-label="ToolBox home" onClick={closeMenu}>
          <span className="brand-mark"><WandSparkles size={19} strokeWidth={2.2} /></span>
          <span>toolbox<span className="brand-period">.</span></span>
        </Link>

        <button
          className="mobile-menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <Link className={`nav-link${isHome ? ' active' : ''}`} to="/" onClick={closeMenu}>Homepage</Link>
          <Link className={`nav-link${pathname === '/contact' ? ' active' : ''}`} to="/contact" onClick={closeMenu}>Contact</Link>
          <Link className={`nav-link${pathname === '/about' ? ' active' : ''}`} to="/about" onClick={closeMenu}>About</Link>
          <Link className={`nav-link${pathname === '/privacy-policy' ? ' active' : ''}`} to="/privacy-policy" onClick={closeMenu}>Privacy Policy</Link>
          <div className="mobile-nav-actions">
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button theme-toggle desktop-theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main mx-auto w-full max-w-[1180px]">
        <div className="footer-brand">
          <Link className="brand" to="/" aria-label="ToolBox home">
            <span className="brand-mark"><WandSparkles size={19} strokeWidth={2.2} /></span>
            <span>toolbox<span className="brand-period">.</span></span>
          </Link>
          <p>Free browser-based tools for everyday tasks.</p>
        </div>
        <div className="footer-links">
          <div><strong>Explore</strong><Link to="/">Homepage</Link><Link to="/about">About</Link><Link to="/privacy-policy">Privacy Policy</Link></div>
          <div><strong>Contact</strong><Link to="/contact">Contact us</Link><a href="mailto:mahisavani29@gmail.com"><AtSign size={15} /> mahisavani29@gmail.com</a></div>
        </div>
      </div>
      <div className="footer-bottom mx-auto w-full max-w-[1180px]">
        <span>© ToolBox</span>
      </div>
    </footer>
  )
}
