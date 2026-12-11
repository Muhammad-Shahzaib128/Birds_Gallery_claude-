import BirdCard from './BirdCard.jsx';
import { getBird } from '../utils/birds.js';

/* A grid of cards for a list of bird ids, with an empty-state message. */
export default function BirdList({ ids, emptyMessage }) {
  const birds = ids.map(getBird).filter(Boolean);

  return (
    <div className="grid">
      {birds.length ? birds.map((bird) => <BirdCard key={bird.id} bird={bird} />) : <p>{emptyMessage}</p>}
    </div>
  );
}
