import { useEffect, useState } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrollTone, setScrollTone] = useState<'transparent' | 'dark-frosted' | 'light-frosted'>(
    'transparent'
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      const heroEl = document.getElementById('home');
      const heroThreshold = heroEl ? heroEl.offsetHeight - 96 : window.innerHeight - 96;

      if (y < 36) {
        setScrollTone('transparent');
      } else if (y < heroThreshold) {
        setScrollTone('dark-frosted');
      } else {
        setScrollTone('light-frosted');
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar navbar--${scrollTone} ${mobileOpen ? 'navbar--menu-open' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__brand-name">DESIGN AND DECORE</span>
          <span className="navbar__brand-sub">ARCHITECT AND INTERIOR DESIGN</span>
        </a>

        <nav className="navbar__desktop-nav" aria-label="Primary Navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar__link">
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="navbar__toggle-line" />
          <span className="navbar__toggle-line" />
        </button>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`navbar__mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile Navigation" className="navbar__mobile-nav">
          <ul className="navbar__mobile-list">
            {NAV_LINKS.map((link, index) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="navbar__mobile-link"
                  onClick={handleLinkClick}
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  <span className="navbar__mobile-index">0{index + 1}</span>
                  <span className="navbar__mobile-label">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__mobile-footer">
          <p className="navbar__mobile-tagline">Transforming Spaces. Creating Experiences.</p>
          <p className="navbar__mobile-meta">ARCHITECTURE • INTERIOR DESIGN • DECOR</p>
        </div>
      </div>
    </header>
  );
}
