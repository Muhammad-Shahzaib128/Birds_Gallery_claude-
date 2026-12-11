import BirdImage from './BirdImage.jsx';
import { useBirds } from '../context/BirdContext.jsx';
import { STATUS } from '../data/constants.js';
import { onEnter } from '../utils/keys.js';

export default function BirdCard({ bird, extra, k = 0 }) {
  const { favs, toggleFav, openBird } = useBirds();
  const isFav = favs.includes(bird.id);
  const open = () => openBird(bird.id);

  return (
    <article className="card" tabIndex={0} onClick={open} onKeyDown={onEnter(open)}>
      <div className="ph">
        <BirdImage id={bird.id} k={k} alt={bird.name} />
      </div>
      <div>
        <h3>{bird.name}</h3>
        <i>{bird.sci}</i>
        <br />
        {extra || STATUS[bird.st]}
      </div>
      <button
        className="fav"
        aria-label={'Favorite ' + bird.name}
        aria-pressed={isFav}
        onClick={(event) => {
          event.stopPropagation();
          toggleFav(bird.id);
        }}
      >
        {isFav ? '♥' : '♡'}
      </button>
    </article>
  );
}
