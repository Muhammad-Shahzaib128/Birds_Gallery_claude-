import { useState } from 'react';
import BirdImage from './BirdImage.jsx';
import { useBirds } from '../context/BirdContext.jsx';
import { BIRDS } from '../data/birds.js';
import { randomBird } from '../utils/birds.js';

const birdForToday = () => BIRDS[Math.floor(Date.now() / 864e5) % BIRDS.length];

export default function BirdOfTheDay() {
  const { openBird } = useBirds();
  const [bird, setBird] = useState(birdForToday);

  return (
    <section>
      <h2>Bird of the day</h2>
      <div className="split">
        <div className="tall">
          <BirdImage id={bird.id} alt={bird.name} />
        </div>
        <div>
          <h3>{bird.name}</h3>
          <i>{bird.sci}</i>
          <p>
            {bird.life}. {bird.hab}.
          </p>
          <p>{bird.fact}</p>
          <button className="btn g" onClick={() => openBird(bird.id)}>
            Explore
          </button>
          <button className="btn" onClick={() => setBird(randomBird())}>
            Another bird
          </button>
        </div>
      </div>
    </section>
  );
}
