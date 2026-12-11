import { useEffect, useState } from 'react';
import { BIRDS } from '../data/birds.js';
import { fetchBirdPhotos } from '../utils/photos.js';

/* Returns { [birdId]: [{ url, page }] }, filling in as requests complete. */
export default function useBirdPhotos() {
  const [photos, setPhotos] = useState({});

  useEffect(() => {
    let active = true;
    BIRDS.forEach((bird) => {
      fetchBirdPhotos(bird).then((list) => {
        if (active) setPhotos((previous) => ({ ...previous, [bird.id]: list }));
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return photos;
}
