import BirdCard from './BirdCard.jsx';
import { BIRDS } from '../data/birds.js';

export default function FeaturedSpecies() {
  return (
    <section className="dk">
      <h2>Featured species</h2>
      <div className="grid feat">
        {BIRDS.slice(0, 12).map((bird) => (
          <BirdCard key={bird.id} bird={bird} />
        ))}
      </div>
    </section>
  );
}
