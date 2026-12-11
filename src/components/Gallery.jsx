import { useMemo, useState } from 'react';
import BirdImage from './BirdImage.jsx';
import Lightbox from './Lightbox.jsx';
import { BIRDS } from '../data/birds.js';
import { CATEGORIES } from '../data/constants.js';
import { hasCategory } from '../utils/birds.js';
import { onEnter } from '../utils/keys.js';

/* "All" plus every category that has at least one bird. */
const FILTER_BUTTONS = ['', ...CATEGORIES].filter(
  (category) => !category || BIRDS.some((bird) => hasCategory(bird, category))
);

export default function Gallery() {
  const [category, setCategory] = useState('');
  const [lightIndex, setLightIndex] = useState(null);

  const shown = useMemo(
    () => (category ? BIRDS.filter((bird) => hasCategory(bird, category)) : BIRDS),
    [category]
  );

  return (
    <>
      <section id="gallery" className="dk">
        <h2>Gallery</h2>
        <div className="bar">
          {FILTER_BUTTONS.map((name) => (
            <button key={name || 'all'} onClick={() => setCategory(name)}>
              {name || 'All'}
            </button>
          ))}
        </div>
        <div className="mason">
          {shown.map((bird, index) => (
            <article
              key={bird.id}
              className="card"
              tabIndex={0}
              onClick={() => setLightIndex(index)}
              onKeyDown={onEnter(() => setLightIndex(index))}
            >
              <div className="ph">
                <BirdImage id={bird.id} k={2} alt={bird.name} />
              </div>
              {bird.name}
            </article>
          ))}
        </div>
      </section>
      {/* Rendered outside the dark section so the dialog uses the page theme. */}
      <Lightbox birds={shown} index={lightIndex} onChange={setLightIndex} onClose={() => setLightIndex(null)} />
    </>
  );
}
