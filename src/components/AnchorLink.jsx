import { scrollToTarget } from '../utils/scroll.js';

/* In-page link that scrolls smoothly (Lenis when available). */
export default function AnchorLink({ href, onNavigate, children, ...rest }) {
  const handleClick = (event) => {
    event.preventDefault();
    if (onNavigate) onNavigate();
    scrollToTarget(href);
  };

  return (
    <a {...rest} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
