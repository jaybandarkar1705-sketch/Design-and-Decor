import './Footer.css';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-block">
            <span className="footer__brand">DESIGN AND DECORE</span>
            <span className="footer__category">ARCHITECT AND INTERIOR DESIGN</span>
            <p className="footer__tagline">Transforming Spaces. Creating Experiences.</p>
          </div>

          <nav className="footer__nav" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer__link">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">© 2026 Design and Decore. Demo Website.</p>
          <p className="footer__note">ARCHITECTURE • INTERIOR DESIGN • DECOR</p>
        </div>
      </div>
    </footer>
  );
}
