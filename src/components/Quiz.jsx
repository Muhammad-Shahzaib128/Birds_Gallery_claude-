import { useState } from 'react';
import BirdImage from './BirdImage.jsx';
import { useBirds } from '../context/BirdContext.jsx';
import { BIRDS } from '../data/birds.js';
import { randomBird, shuffle } from '../utils/birds.js';

const OPTION_COUNT = 4;

function newQuestion() {
  const answer = randomBird();
  const options = new Set([answer]);
  while (options.size < Math.min(OPTION_COUNT, BIRDS.length)) options.add(randomBird());
  return { answer, options: shuffle([...options]) };
}

export default function Quiz() {
  const { openBird } = useBirds();
  const [question, setQuestion] = useState(newQuestion);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);

  const { answer, options } = question;

  const choose = (bird) => {
    if (picked) return;
    setPicked(bird.id);
    setTotal((count) => count + 1);
    if (bird.id === answer.id) setScore((count) => count + 1);
  };

  const next = () => {
    setQuestion(newQuestion());
    setPicked(null);
  };

  const result = picked
    ? (picked === answer.id ? 'Correct. ' : 'Not this one. It is the ' + answer.name + '. ') +
      'Score ' +
      score +
      ' of ' +
      total +
      '.'
    : '';

  return (
    <div className="split">
      <div className="tall">
        <BirdImage key={answer.id} id={answer.id} alt="Mystery bird" />
      </div>
      <div>
        <div>
          {options.map((bird) => (
            <button key={bird.id} className="btn" disabled={!!picked} onClick={() => choose(bird)}>
              {bird.name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{result}</p>
        <button className="btn" onClick={next}>
          Next question
        </button>
        <button className="btn g" onClick={() => openBird(randomBird().id)}>
          Surprise me with a bird
        </button>
      </div>
    </div>
  );
}
