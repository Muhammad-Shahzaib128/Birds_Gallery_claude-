import { BIRDS } from '../data/birds.js';

export const getBird = (id) => BIRDS.find((bird) => bird.id === id);

export const hasCategory = (bird, category) => bird.cats.split(',').includes(category);

export const randomBird = () => BIRDS[Math.floor(Math.random() * BIRDS.length)];

/* Fisher-Yates shuffle (returns a new array). */
export const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
