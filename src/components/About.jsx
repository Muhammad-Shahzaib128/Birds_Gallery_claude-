import { useRef } from 'react';
import BirdImage from './BirdImage.jsx';
import useReveal from '../hooks/useReveal.js';

export default function About() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="about" className="split" ref={ref}>
      <div className="tall rv">
        <BirdImage id="owl" alt="Snowy Owl" />
      </div>
      <div>
        <h2>MORE THAN JUST BIRDS.</h2>
        <p>
          There are roughly 11,000 living bird species. Some cross oceans, some never leave the ground, and some
          can hover in front of a single flower. Their feathers, songs and habits record millions of years of
          adaptation.
        </p>
        <div className="small rv">
          <BirdImage id="hummingbird" alt="Hummingbird" />
        </div>
      </div>
    </section>
  );
}
