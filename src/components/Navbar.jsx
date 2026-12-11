import { useEffect, useState } from 'react';
import AnchorLink from './AnchorLink.jsx';

const LINKS = [
  ['#home', 'Home'],
  ['#explore', 'Explore'],
  ['#categories', 'Categories'],
  ['#gallery', 'Gallery'],
  ['#discover', 'Discover'],
  ['#about', 'About'],
];

export default function Navbar({ onSearch, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={scrolled ? 's' : ''}>
      <b>AVIAN</b>
      <div id="links" className={menuOpen ? 'o' : ''}>
        {LINKS.map(([href, label]) => (
          <AnchorLink key={href} href={href} onNavigate={() => setMenuOpen(false)}>
            {label}
          </AnchorLink>
        ))}
      </div>
      <button id="find" aria-label="Search" onClick={onSearch}>
        ⌕
      </button>
      <button id="theme" aria-label="Toggle theme" onClick={onToggleTheme}>
        ◐
      </button>
      <button id="menu" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        ☰
      </button>
    </nav>
  );
}
