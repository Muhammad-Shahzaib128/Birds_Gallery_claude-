import { useEffect, useRef } from 'react';
import AnchorLink from './AnchorLink.jsx';
import BirdImage from './BirdImage.jsx';
import { gsap, prefersReducedMotion } from '../utils/motion.js';

export default function Hero() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('h1 span', { y: 80, opacity: 0, stagger: 0.15, duration: 1.1, ease: 'power3.out' });
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (event) => {
    if (!titleRef.current || prefersReducedMotion()) return;
    gsap.to(titleRef.current, { x: (event.clientX / window.innerWidth - 0.5) * 18, duration: 1 });
  };

  return (
    <section id="home" className="dk" ref={sectionRef} onPointerMove={handlePointerMove}>
      <div>
        <h1 ref={titleRef}>
          <span>DISCOVER THE</span>
          <span>EXTRAORDINARY</span>
          <span>WORLD OF BIRDS.</span>
        </h1>
        <p>
          Explore the diversity, beauty and fascinating lives of birds from every corner of our planet.
        </p>
        <AnchorLink className="btn g" href="#explore">
          EXPLORE SPECIES
        </AnchorLink>
        <AnchorLink className="btn" href="#about">
          DISCOVER THE WILD
        </AnchorLink>
        <p style={{ marginTop: '3rem' }}>Scroll ↓</p>
      </div>
      <div className="plate">
        <BirdImage id="macaw" alt="Scarlet Macaw" eager />
      </div>
    </section>
  );
}
