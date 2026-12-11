import BirdCard from './BirdCard.jsx';
import { BIRDS } from '../data/birds.js';
import { STATUS, THREATS } from '../data/constants.js';

export default function Endangered() {
  return (
    <section className="dk">
      <h2>Birds we could lose</h2>
      <div className="grid">
        {BIRDS.filter((bird) => THREATS[bird.id]).map((bird) => {
          const [threat, action] = THREATS[bird.id];
          return (
            <BirdCard
              key={bird.id}
              bird={bird}
              extra={
                <>
                  <b>{STATUS[bird.st]}</b>. {bird.hab}.
                  <br />
                  Threats: {threat}.
                  <br />
                  Action: {action}.
                </>
              }
            />
          );
        })}
      </div>
    </section>
  );
}
