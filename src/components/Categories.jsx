import BirdImage from './BirdImage.jsx';
import { BIRDS } from '../data/birds.js';
import { CATEGORY_BLURBS, FEATURED_CATEGORIES } from '../data/constants.js';
import { hasCategory } from '../utils/birds.js';
import { onEnter } from '../utils/keys.js';

export default function Categories({ onPick }) {
  return (
    <section id="categories">
      <h2>Eight ways to be a bird</h2>
      <div className="grid cats">
        {FEATURED_CATEGORIES.map((category) => {
          const members = BIRDS.filter((bird) => hasCategory(bird, category));
          const cover = members[members.length - 1];
          if (!cover) return null;
          const pick = () => onPick(category);

          return (
            <article key={category} className="card" tabIndex={0} onClick={pick} onKeyDown={onEnter(pick)}>
              <div className="ph">
                <BirdImage id={cover.id} k={1} alt={category} />
              </div>
              <h3>{category}</h3>
              {CATEGORY_BLURBS[category]}. {members.length} species
            </article>
          );
        })}
      </div>
    </section>
  );
}
