import { useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../utils/motion.js';

/* Clip-path reveal for every ".rv" element inside the referenced container. */
export default function useReveal(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      scope.querySelectorAll('.rv').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(100% 0 0 0)',
          duration: 1.3,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: element, start: 'top 80%' },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}
