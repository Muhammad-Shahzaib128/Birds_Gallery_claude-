import { useCallback, useEffect } from 'react';
import BirdImage from './BirdImage.jsx';
import Modal from './Modal.jsx';

/* index === null means closed. Arrow keys move between photos. */
export default function Lightbox({ birds, index, onChange, onClose }) {
  const open = index !== null;
  const bird = open ? birds[index] : null;

  const step = useCallback(
    (delta) => {
      if (!birds.length) return;
      onChange((index + delta + birds.length) % birds.length);
    },
    [birds, index, onChange]
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'ArrowLeft') step(-1);
      else if (event.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, step]);

  return (
    <Modal id="box" open={open && !!bird} onClose={onClose}>
      {bird && (
        <>
          <button onClick={onClose}>Close</button> <button onClick={() => step(-1)}>Previous</button>{' '}
          <button onClick={() => step(1)}>Next</button>
          <BirdImage id={bird.id} k={2} alt={bird.name} />
          <h3>{bird.name}</h3>
        </>
      )}
    </Modal>
  );
}
