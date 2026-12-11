import { BIRDS } from './birds.js';
import { CATEGORIES, STATUS, LIFESPAN_BANDS } from './constants.js';

const unique = (key) => [...new Set(BIRDS.map((bird) => bird[key]))];

/* One entry per dropdown in the collection toolbar. */
export const FILTERS = [
  {
    key: 'category',
    label: 'All categories',
    options: CATEGORIES,
    test: (bird, value) => bird.cats.split(',').includes(value),
  },
  {
    key: 'habitat',
    label: 'All habitats',
    options: unique('hab'),
    test: (bird, value) => bird.hab === value,
  },
  {
    key: 'diet',
    label: 'All diets',
    options: unique('diet'),
    test: (bird, value) => bird.diet === value,
  },
  {
    key: 'lifespan',
    label: 'Any lifespan',
    options: LIFESPAN_BANDS,
    test: (bird, value) => LIFESPAN_BANDS[Number(bird.band) - 1] === value,
  },
  {
    key: 'status',
    label: 'Any status',
    options: Object.values(STATUS),
    test: (bird, value) => STATUS[bird.st] === value,
  },
];
