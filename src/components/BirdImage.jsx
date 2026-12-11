import { useState } from 'react';
import { useBirds } from '../context/BirdContext.jsx';
import { getBird } from '../utils/birds.js';
import { fallbackSvg } from '../utils/images.js';

const NO_PHOTOS = [];

/* Shows photo number "k" for a bird, tries the alternatives if one fails to
   load, and finally falls back to the illustrated placeholder. */
export default function BirdImage({ id, k = 0, alt, eager = false }) {
  const { photos } = useBirds();
  const bird = getBird(id);
  const list = photos[id] || NO_PHOTOS;
  const [failureState, setFailureState] = useState({ id, k, list, count: 0 });
  const failed = failureState.id === id && failureState.k === k && failureState.list === list
    ? failureState.count
    : 0;

  if (!bird) return null;

  const total = list.length;
  const src = failed < total ? list[(k + failed) % total].url : fallbackSvg(bird);

  return (
    <div className="bird-image-frame">
      <img
        className="bird-image-main"
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => {
          if (failed < total) setFailureState({ id, k, list, count: failed + 1 });
        }}
      />
    </div>
  );
}
