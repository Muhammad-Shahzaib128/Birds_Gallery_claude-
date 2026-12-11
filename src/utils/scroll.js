/* Shared handle to the Lenis smooth-scroll instance (null when unavailable). */
export const scroller = { lenis: null };

export function scrollToTarget(selector) {
  if (scroller.lenis) {
    scroller.lenis.scrollTo(selector);
    return;
  }
  const element = document.querySelector(selector);
  if (element) element.scrollIntoView({ behavior: 'smooth' });
}

export function pauseScroll() {
  if (scroller.lenis) scroller.lenis.stop();
}

export function resumeScroll() {
  if (scroller.lenis) scroller.lenis.start();
}
