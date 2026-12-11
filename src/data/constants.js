export const STATUS = {
  LC: 'Least Concern',
  VU: 'Vulnerable',
  EN: 'Endangered',
  CR: 'Critically Endangered',
};

export const CATEGORIES = [
  'Birds of Prey',
  'Parrots',
  'Owls',
  'Water Birds',
  'Songbirds',
  'Seabirds',
  'Flightless Birds',
  'Wading Birds',
  'Forest Birds',
  'Ground Birds',
];

/* The "Eight ways to be a bird" section shows the first eight categories. */
export const FEATURED_CATEGORIES = CATEGORIES.slice(0, 8);

export const CATEGORY_BLURBS = {
  'Birds of Prey': 'Sharp-eyed hunters',
  Parrots: 'Clever, curved-billed climbers',
  Owls: 'Silent-winged hunters',
  'Water Birds': 'Lives tied to water',
  Songbirds: 'Perching singers',
  Seabirds: 'Makers of a living at sea',
  'Flightless Birds': 'Grounded or reluctant fliers',
  'Wading Birds': 'Long legs in shallows',
};

/* bird id -> [threat, conservation action] */
export const THREATS = {
  owl: ['Climate change and collisions', 'Population monitoring across the Arctic'],
  puffin: ['Food shortages, warming seas, introduced predators', 'Protecting colonies and fish stocks'],
  hornbill: ['Forest loss and hunting', 'Protecting nest trees'],
  penguin: ['Loss of sea ice', 'Cutting emissions and protecting colonies'],
  kakapo: ['Introduced predators and low fertility', 'Intensive management on predator-free islands'],
  pheagle: ['Deforestation and shooting', 'Forest protection and captive breeding'],
  crane: ['Habitat loss and power lines', 'Legal protection and reintroduction'],
};

/* Index = (band - 1) */
export const LIFESPAN_BANDS = ['Shorter-lived', 'Medium', 'Long-lived'];
