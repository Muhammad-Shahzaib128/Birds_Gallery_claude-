import { useEffect } from 'react';
import BirdImage from './BirdImage.jsx';
import Modal from './Modal.jsx';
import { useBirds } from '../context/BirdContext.jsx';
import { STATUS } from '../data/constants.js';
import { getBird } from '../utils/birds.js';

function ProfileContent({ bird, onClose }) {
  const { favs, toggleFav, photos } = useBirds();
  const saved = favs.includes(bird.id);
  const credits = (photos[bird.id] || []).slice(0, 4);

  const rows = [
    ['Classification', 'Aves; ' + bird.cats.split(',').join(', ')],
    ['Typical lifespan', bird.life],
    ['Length', bird.len],
    ['Wingspan', bird.wing],
    ['Weight', bird.wt],
    ['Habitat', bird.hab],
    ['Distribution', bird.range],
    ['Diet', bird.diet],
    ['Behavior', bird.beh],
    ['Reproduction', bird.rep],
    ['Status', STATUS[bird.st]],
  ];

  return (
    <>
      <button onClick={onClose}>← Back</button> <button onClick={() => toggleFav(bird.id)}>{saved ? '♥ Saved' : '♡ Save'}</button>
      <br />
      <br />
      <div className="split">
        <div className="tall">
          <BirdImage id={bird.id} alt={bird.name} />
        </div>
        <div>
          <h2>{bird.name}</h2>
          <i>{bird.sci}</i>
          <dl>
            {rows.map(([label, value]) => (
              <div key={label} style={{ display: 'contents' }}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>{bird.fact}</p>
        </div>
      </div>
      <br />
      <div className="grid">
        {[1, 2, 3].map((k) => (
          <div key={k} className="tall" style={{ height: '300px' }}>
            <BirdImage id={bird.id} k={k} alt={bird.name} />
          </div>
        ))}
      </div>
      <p>
        Photo credits:{' '}
        {credits.length
          ? credits.map((photo, index) => (
              <span key={index}>
                {index > 0 && ', '}
                <a target="_blank" rel="noopener noreferrer" href={photo.page}>
                  <u>photo {index + 1}</u>
                </a>
              </span>
            ))
          : 'original illustration'}
      </p>
    </>
  );
}

/* Full-screen species profile, driven by the "#bird/<id>" URL hash. */
export default function BirdProfile({ birdId, onClose }) {
  const { markSeen } = useBirds();
  const bird = birdId ? getBird(birdId) : null;
  const id = bird ? bird.id : null;

  useEffect(() => {
    if (id) markSeen(id);
  }, [id, markSeen]);

  return (
    <Modal id="prof" open={!!bird} onClose={onClose} scrollKey={id}>
      {bird && <ProfileContent bird={bird} onClose={onClose} />}
    </Modal>
  );
}
