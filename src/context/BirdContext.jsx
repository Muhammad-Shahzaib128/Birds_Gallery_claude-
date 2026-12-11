/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import useBirdPhotos from '../hooks/useBirdPhotos.js';
import { getBird } from '../utils/birds.js';

const MAX_RECENT = 4;

const BirdContext = createContext(null);

const cleanIds = (value) =>
  Array.isArray(value) ? value.filter((id) => typeof id === 'string' && getBird(id)) : [];

/* Shared state: favourites, recently viewed birds, loaded photos. */
export function BirdProvider({ children }) {
  const [favs, setFavs] = useLocalStorage('fav', [], cleanIds);
  const [seen, setSeen] = useLocalStorage('seen', [], cleanIds);
  const photos = useBirdPhotos();

  const toggleFav = useCallback(
    (id) => setFavs((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id])),
    [setFavs]
  );

  const markSeen = useCallback(
    (id) => setSeen((list) => [id, ...list.filter((item) => item !== id)].slice(0, MAX_RECENT)),
    [setSeen]
  );

  const openBird = useCallback((id) => {
    window.location.hash = 'bird/' + id;
  }, []);

  const value = useMemo(
    () => ({ favs, seen, photos, toggleFav, markSeen, openBird }),
    [favs, seen, photos, toggleFav, markSeen, openBird]
  );

  return <BirdContext.Provider value={value}>{children}</BirdContext.Provider>;
}

export function useBirds() {
  const context = useContext(BirdContext);
  if (!context) throw new Error('useBirds must be used inside <BirdProvider>');
  return context;
}
