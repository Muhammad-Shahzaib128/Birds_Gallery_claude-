import { useCallback, useEffect, useState } from 'react';
import { getBird } from '../utils/birds.js';

/* Reads "#bird/<id>" from the URL. Returns the open bird id (or null). */
function readBirdId() {
  const id = window.location.hash.split('bird/')[1];
  return getBird(id) ? id : null;
}

export default function useHashRoute() {
  const [birdId, setBirdId] = useState(readBirdId);

  useEffect(() => {
    const sync = () => setBirdId(readBirdId());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const closeProfile = useCallback(() => {
    window.history.pushState('', document.title, window.location.pathname + window.location.search);
    setBirdId(null);
  }, []);

  return { birdId, closeProfile };
}
