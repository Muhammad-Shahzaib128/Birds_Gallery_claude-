import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/motion.js';
import { scroller } from '../utils/scroll.js';

/* Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export default function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis();
    scroller.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /* A profile may already be open (deep link): keep the page still behind it. */
    if (document.querySelector('dialog[open]')) lenis.stop();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);
}
