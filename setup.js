#!/usr/bin/env node
/* =====================================================================
 *  AVIAN - project scaffold
 *  ---------------------------------------------------------------------
 *  Run:   node setup.js            (creates the project in this folder)
 *         node setup.js --force    (overwrite files that already exist)
 *         node setup.js --install  (also runs "npm install" for you)
 *
 *  Creates a Vite + React project with a component architecture:
 *    package.json, vite.config.mjs, index.html, .gitignore
 *    src/main.jsx, src/App.jsx
 *    src/components/*  src/hooks/*  src/context/*
 *    src/data/*        src/utils/*  src/styles/global.css
 *
 *  Works with both CommonJS and ES-module Node setups. Requires Node 18+.
 * ===================================================================== */

const FORCE = process.argv.includes('--force');
const INSTALL = process.argv.includes('--install');

/* ---------------------------------------------------------------------
 *  1. BIRD DATASET  (id|name|scientific|categories|status|habitat|diet|
 *     lifespan band|lifespan|length|wingspan|weight|range|behaviour|
 *     breeding|fact|colour)
 * --------------------------------------------------------------------- */
const FIELDS = 'id name sci cats st hab diet band life len wing wt range beh rep fact col'.split(' ');

const BIRD_ROWS = String.raw`
macaw|Scarlet Macaw|Ara macao|Parrots|LC|Forest|Fruit and seeds|3|40–50 years|81–96 cm|About 1 m|About 1 kg|Mexico to Amazonia|Social, loud, usually in pairs|Tree cavities; 2–4 eggs|Mated pairs often fly wingtip to wingtip.|#c8321e
eagle|Bald Eagle|Haliaeetus leucocephalus|Birds of Prey|LC|Wetland|Fish|2|20–30 years in the wild|70–102 cm|1.8–2.3 m|3–6.3 kg|North America|Hunts and scavenges near water|Huge stick nests; 1–3 eggs|Nests are reused and enlarged for years.|#4a3524
owl|Snowy Owl|Bubo scandiacus|Owls,Birds of Prey|VU|Tundra|Small mammals|1|About 10 years in the wild|52–71 cm|1.2–1.5 m|1.6–3 kg|Arctic circumpolar|Often hunts in daylight|Ground nests; clutch varies with prey|Lemming numbers strongly affect breeding.|#e8e8e2
puffin|Atlantic Puffin|Fratercula arctica|Seabirds,Water Birds|VU|Coast and ocean|Fish|2|20 years or more|26–30 cm|47–63 cm|About 400 g|North Atlantic|Winters at sea, nests in colonies|Burrows; 1 egg|It can carry several fish crosswise in its bill.|#222a33
peacock|Indian Peafowl|Pavo cristatus|Flightless Birds|LC|Forest|Omnivore|2|About 20 years|Male to 2.2 m with train|1.4–1.6 m|2.7–6 kg|Indian subcontinent|Forages on the ground, roosts in trees|Ground nest; 4–8 eggs|The train is made of upper tail coverts. Despite its weight, it can fly.|#126b73
kingfisher|Common Kingfisher|Alcedo atthis|Water Birds|LC|Wetland|Fish|1|Often only a few years|16–17 cm|About 25 cm|34–46 g|Europe, Asia, North Africa|Dives from a perch|Bank tunnels; 5–7 eggs|Its blue comes from feather structure, not blue pigment.|#1583c4
flamingo|American Flamingo|Phoenicopterus ruber|Wading Birds,Water Birds|LC|Wetland|Algae and invertebrates|3|30 years or more|120–145 cm|About 1.5 m|2–3 kg|Caribbean and Galápagos|Filter-feeds with its head upside down|Mud mound; 1 egg|Pink colour comes from carotenoids in food.|#e9718a
toucan|Toco Toucan|Ramphastos toco|Songbirds|LC|Forest|Fruit and seeds|2|About 20 years|55–65 cm|About 1.2 m|500–860 g|South America|Hops between branches in small groups|Tree hollows; 2–4 eggs|The large bill helps shed heat.|#17191c
hornbill|Great Hornbill|Buceros bicornis|Songbirds|VU|Forest|Fruit and seeds|3|35 years or more|95–130 cm|About 1.5 m|2–4 kg|India and Southeast Asia|Disperses forest seeds|Female seals herself into a tree cavity|The male feeds the sealed-in female.|#c79a2b
hummingbird|Ruby-throated Hummingbird|Archilochus colubris|Songbirds|LC|Forest|Nectar|1|Typically 3–5 years|7–9 cm|8–11 cm|2–6 g|Eastern North and Central America|Hovers and migrates long distances|Tiny cup nest; 2 eggs|Many cross the Gulf of Mexico without stopping.|#2f7d4f
penguin|Emperor Penguin|Aptenodytes forsteri|Seabirds,Flightless Birds,Water Birds|EN|Coast and ocean|Fish|2|15–20 years|About 1.1 m|Flippers, no flight|22–45 kg|Antarctica|Huddles against the cold|1 egg, incubated on the male's feet|It breeds during the Antarctic winter.|#273344
pheasant|Golden Pheasant|Chrysolophus pictus|Songbirds|LC|Forest|Omnivore|1|About 5–6 years in the wild|90–105 cm (male)|About 70 cm|About 600 g|Western China|Shy ground forager|Ground nest; 5–12 eggs|Males fan a golden cape in courtship.|#d9a11e
kakapo|Kākāpō|Strigops habroptilus|Parrots,Flightless Birds|CR|Forest|Fruit and seeds|3|About 60 years or more|58–64 cm|Cannot fly|1–4 kg|New Zealand|Nocturnal climber|Breeds mainly in rimu mast years|It is the world's heaviest parrot.|#6f8a2c
pheagle|Philippine Eagle|Pithecophaga jefferyi|Birds of Prey|CR|Forest|Small mammals|3|30 years or more|86–102 cm|About 2 m|4–8 kg|Philippines|Hunts from the canopy|Usually 1 chick every 2 years|It is the national bird of the Philippines.|#6b4a30
crane|Whooping Crane|Grus americana|Wading Birds|EN|Wetland|Omnivore|2|About 22–30 years|About 1.5 m|2–2.3 m|4.5–8.5 kg|North America|Migratory, with dancing displays|Usually 2 eggs|It fell to about 20 birds in the 1940s.|#dcdcd4
robin|European Robin|Erithacus rubecula|Songbirds|LC|Forest|Invertebrates|1|About 2 years on average|12.5–14 cm|20–22 cm|16–22 g|Europe and western Asia|Sings for much of the year|Cup nest; 4–6 eggs|It may sing at night near street lights.|#d4672a
`;

/* Toucan, hornbill, pheasant and hummingbird are not true songbirds, and the
   Indian peafowl can fly, so it is not listed as flightless. */
const CATEGORY_OVERRIDES = {
  toucan: 'Forest Birds',
  hornbill: 'Forest Birds',
  hummingbird: 'Forest Birds',
  pheasant: 'Ground Birds',
  peacock: 'Ground Birds',
};

function buildBirds() {
  return BIRD_ROWS.split('\n')
    .map((row) => row.trim())
    .filter(Boolean)
    .map((row) => {
      const values = row.split('|');
      if (values.length !== FIELDS.length) {
        throw new Error('Bad bird row (expected ' + FIELDS.length + ' fields, got ' + values.length + '): ' + row);
      }
      const bird = {};
      FIELDS.forEach((key, i) => {
        bird[key] = values[i];
      });
      if (CATEGORY_OVERRIDES[bird.id]) bird.cats = CATEGORY_OVERRIDES[bird.id];
      return bird;
    });
}

/* ---------------------------------------------------------------------
 *  2. FILE CONTENTS
 *     (React source lives in String.raw blocks. Rule for this file: the
 *      generated code never uses backticks or dollar-brace sequences.)
 * --------------------------------------------------------------------- */

const PACKAGE_JSON = {
  name: 'avian-birds',
  private: true,
  version: '1.0.0',
  scripts: {
    dev: 'vite',
    build: 'vite build',
    preview: 'vite preview',
  },
  dependencies: {
    gsap: '^3.12.5',
    lenis: '^1.1.18',
    react: '^18.3.1',
    'react-dom': '^18.3.1',
  },
  devDependencies: {
    '@vitejs/plugin-react': '^4.3.3',
    vite: '^5.4.10',
  },
};

const VITE_CONFIG = String.raw`
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`;

const GITIGNORE = String.raw`
node_modules
dist
.DS_Store
`;

const INDEX_HTML = String.raw`
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>AVIAN | Discover the Extraordinary World of Birds</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500&family=Instrument+Sans:wght@400;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;

const GLOBAL_CSS = String.raw`
:root{--bg:#f3f2e9;--fg:#1c211d;--deep:#12281e;--gold:#c9a23f;--line:#1c211d26}
.dark{--bg:#101713;--fg:#eceadd;--line:#eceadd26}
*{box-sizing:border-box;margin:0}body{background:var(--bg);color:var(--fg);font:16px/1.65 'Instrument Sans',sans-serif;overflow-x:hidden}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:300;line-height:1.02}h2{font-size:clamp(2.4rem,6vw,5.5rem);margin-bottom:1.5rem}h3{font-size:1.5rem}
a{color:inherit;text-decoration:none}img{display:block;width:100%;height:100%;object-fit:cover;background:var(--deep);transition:transform .8s}
button,select,input{font:inherit;color:inherit;background:none;border:1px solid var(--line);border-radius:30px;padding:.55rem 1.1rem;cursor:pointer}option{background:var(--bg);color:var(--fg)}
section{padding:clamp(4rem,9vw,8rem) 5vw}.dk{background:var(--deep);color:#f3f2e9;--line:#ffffff30;--bg:#12281e;--fg:#f3f2e9}
nav{position:fixed;inset:0 0 auto;z-index:9;display:flex;gap:1.5rem;align-items:center;padding:1rem 5vw;color:#fff;transition:.4s}nav.s{background:var(--deep)}nav b{font:500 1.5rem Fraunces,serif;letter-spacing:.2em;margin-right:auto}#links{display:flex;gap:1.5rem}#menu{display:none}
#home{min-height:100svh;display:grid;grid-template-columns:1.2fr 1fr;gap:3vw;align-items:end;padding-top:7rem}
h1{font-size:clamp(2.7rem,7vw,7.5rem);position:relative;z-index:2;margin-bottom:1.5rem}h1 span{display:block}.plate{height:78svh;border-radius:50vw 50vw 0 0;overflow:hidden}
.btn{display:inline-block;border:1px solid var(--gold);border-radius:30px;padding:.8rem 1.5rem;margin:1.5rem .5rem 0 0;cursor:pointer}.btn.g{background:var(--gold);color:#12281e}
.split{display:grid;grid-template-columns:3fr 2fr;gap:5vw;align-items:center}.tall{height:75vh;overflow:hidden}.small{height:36vh;margin-top:2rem;width:75%}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:2.5rem 1.5rem}
.card{cursor:pointer;position:relative}.card .ph{aspect-ratio:4/5;overflow:hidden;margin-bottom:.8rem}.card:hover img,.card:focus img{transform:scale(1.07)}
.fav{position:absolute;top:.6rem;right:.6rem;background:#12281ecc;color:var(--gold);border:0}
.feat{grid-template-columns:repeat(4,1fr)}.feat .card:nth-child(6n+1){grid-column:span 2;grid-row:span 2}
.cats{grid-template-columns:repeat(4,1fr)}.cats .card:nth-child(even){margin-top:3rem}
.list{grid-template-columns:1fr}.list .card{display:grid;grid-template-columns:110px 1fr;gap:1.2rem;align-items:center;border-bottom:1px solid var(--line)}
.bar{display:flex;flex-wrap:wrap;gap:.6rem;margin-bottom:2rem}
.mason{columns:4 220px}.mason .card{break-inside:avoid;margin-bottom:1rem}.mason .card:nth-child(3n) .ph{aspect-ratio:1}
dialog{border:0;padding:5vw;width:100%;max-width:100%;height:100%;max-height:100%;overflow:auto;background:var(--bg);color:var(--fg)}dl{display:grid;grid-template-columns:auto 1fr;gap:.4rem 1.5rem;margin:1.5rem 0}dt{opacity:.65}
#box img{object-fit:contain;height:75vh}.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;min-width:600px}td,th{border-bottom:1px solid var(--line);padding:.8rem;text-align:left;vertical-align:top}
#cta{min-height:80vh;position:relative;display:grid;place-content:center;text-align:center;color:#fff}#cta>img{position:absolute;inset:0;filter:brightness(.45)}#cta div{position:relative}
@media(max-width:800px){#home,.split{grid-template-columns:1fr}.plate{height:50svh;order:-1}.feat,.cats{grid-template-columns:1fr 1fr;gap:1rem}#menu{display:block}#links{display:none;position:absolute;top:100%;left:0;right:0;background:var(--deep);padding:1.5rem;flex-direction:column}#links.o{display:flex}nav{gap:.5rem}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const MAIN_JSX = String.raw`
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { BirdProvider } from './context/BirdContext.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BirdProvider>
      <App />
    </BirdProvider>
  </StrictMode>
);
`;

const APP_JSX = String.raw`
import { useCallback, useEffect, useRef } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Categories from './components/Categories.jsx';
import FeaturedSpecies from './components/FeaturedSpecies.jsx';
import Collection from './components/Collection.jsx';
import Endangered from './components/Endangered.jsx';
import BirdOfTheDay from './components/BirdOfTheDay.jsx';
import Gallery from './components/Gallery.jsx';
import Compare from './components/Compare.jsx';
import Discover from './components/Discover.jsx';
import CallToAction from './components/CallToAction.jsx';
import Footer from './components/Footer.jsx';
import BirdProfile from './components/BirdProfile.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';
import useHashRoute from './hooks/useHashRoute.js';
import useCollection from './hooks/useCollection.js';
import useSmoothScroll from './hooks/useSmoothScroll.js';
import { scrollToTarget } from './utils/scroll.js';

export default function App() {
  const [dark, setDark] = useLocalStorage('dark', false, Boolean);
  const collection = useCollection();
  const { setFilter } = collection;
  const searchRef = useRef(null);
  const { birdId, closeProfile } = useHashRoute();

  useSmoothScroll();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const focusSearch = useCallback(() => {
    scrollToTarget('#explore');
    if (searchRef.current) searchRef.current.focus({ preventScroll: true });
  }, []);

  const pickCategory = useCallback(
    (category) => {
      setFilter('category', category);
      scrollToTarget('#explore');
    },
    [setFilter]
  );

  const toggleTheme = useCallback(() => setDark((value) => !value), [setDark]);

  return (
    <>
      <Navbar onSearch={focusSearch} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Categories onPick={pickCategory} />
        <FeaturedSpecies />
        <Collection collection={collection} searchRef={searchRef} />
        <Endangered />
        <BirdOfTheDay />
        <Gallery />
        <Compare />
        <Discover />
        <CallToAction />
      </main>
      <Footer />
      <BirdProfile birdId={birdId} onClose={closeProfile} />
    </>
  );
}
`;

const CONSTANTS_JS = String.raw`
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
`;

const FILTERS_JS = String.raw`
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
`;

const UTILS_STORAGE = String.raw`
export const load = (key) => {
  try {
    return JSON.parse(window.localStorage.getItem(key));
  } catch (error) {
    return null;
  }
};

export const save = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* storage unavailable (private mode, quota) - ignore */
  }
};
`;

const UTILS_BIRDS = String.raw`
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
`;

const UTILS_KEYS = String.raw`
/* Lets a focusable <article> act like a button when Enter is pressed on it. */
export const onEnter = (handler) => (event) => {
  if (event.key === 'Enter' && event.target === event.currentTarget) handler();
};
`;

const UTILS_MOTION = String.raw`
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
`;

const UTILS_SCROLL = String.raw`
/* Shared handle to the Lenis smooth-scroll instance (null when unavailable). */
export const scroller = { lenis: null };

export function scrollToTarget(selector) {
  if (scroller.lenis) {
    scroller.lenis.scrollTo(selector);
    return;
  }
  const element = document.querySelector(selector);
  if (element) element.scrollIntoView({ behavior: 'smooth' });
}

export function pauseScroll() {
  if (scroller.lenis) scroller.lenis.stop();
}

export function resumeScroll() {
  if (scroller.lenis) scroller.lenis.start();
}
`;

const UTILS_IMAGES = String.raw`
const cache = new Map();

/* Illustrated placeholder used until (or instead of) a real photo. */
export function fallbackSvg(bird) {
  if (cache.has(bird.id)) return cache.get(bird.id);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
    '<rect width="400" height="500" fill="#1d3b2c"/>' +
    '<circle cx="270" cy="150" r="90" fill="#c9a23f" opacity=".3"/>' +
    '<path d="M40 390H360" stroke="#8a6a45" stroke-width="12"/>' +
    '<path d="M180 330v60M225 330v60" stroke="#c9a23f" stroke-width="8"/>' +
    '<path d="M60 440Q90 330 130 270Q150 190 230 160Q250 100 305 130L355 150L308 165Q315 290 230 340Q160 370 60 440Z" fill="' +
    bird.col +
    '"/>' +
    '<path d="M150 270Q240 210 275 245Q220 330 90 400Z" fill="#0005"/>' +
    '<circle cx="285" cy="140" r="7" fill="#111" stroke="#fff" stroke-width="3"/>' +
    '</svg>';
  const uri = 'data:image/svg+xml,' + encodeURIComponent(svg);
  cache.set(bird.id, uri);
  return uri;
}
`;

const UTILS_PHOTOS = String.raw`
/* Fetches photos for a bird from Wikipedia + Wikimedia Commons.
   Results are cached per bird, and the returned promise never rejects. */
const cache = new Map();

async function api(host, params) {
  const response = await fetch('https://' + host + '/w/api.php?origin=*&action=query&format=json&' + params);
  return response.json();
}

const fileUrl = (name) => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name);

async function loadPhotos(bird) {
  const list = [];

  try {
    const data = await api(
      'en.wikipedia.org',
      'redirects=1&prop=pageimages&piprop=thumbnail|name&pithumbsize=1280&titles=' + encodeURIComponent(bird.sci)
    );
    const page = Object.values(data.query.pages)[0];
    if (page && page.thumbnail) list.push({ url: page.thumbnail.source, page: fileUrl(page.pageimage) });
  } catch (error) {
    /* offline or blocked - fall back to the illustration */
  }

  try {
    const data = await api(
      'commons.wikimedia.org',
      'generator=search&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=960&gsrsearch=' +
        encodeURIComponent('"' + bird.sci + '" filetype:bitmap')
    );
    Object.values(data.query.pages).forEach((page) => {
      const info = page.imageinfo && page.imageinfo[0];
      if (info && info.mime === 'image/jpeg') list.push({ url: info.thumburl, page: info.descriptionurl });
    });
  } catch (error) {
    /* no extra photos */
  }

  return list;
}

export function fetchBirdPhotos(bird) {
  if (!cache.has(bird.id)) cache.set(bird.id, loadPhotos(bird));
  return cache.get(bird.id);
}
`;

const HOOK_LOCAL_STORAGE = String.raw`
import { useEffect, useState } from 'react';
import { load, save } from '../utils/storage.js';

/* useState that persists to localStorage. "sanitize" can clean stored data. */
export default function useLocalStorage(key, fallback, sanitize) {
  const [value, setValue] = useState(() => {
    const stored = load(key);
    const initial = stored === null || stored === undefined ? fallback : stored;
    return sanitize ? sanitize(initial) : initial;
  });

  useEffect(() => {
    save(key, value);
  }, [key, value]);

  return [value, setValue];
}
`;

const HOOK_HASH_ROUTE = String.raw`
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
`;

const HOOK_BIRD_PHOTOS = String.raw`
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
`;

const HOOK_SMOOTH_SCROLL = String.raw`
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../utils/motion.js';
import { scroller } from '../utils/scroll.js';

/* Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export default function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis();
    scroller.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    /* A profile may already be open (deep link): keep the page still behind it. */
    if (document.querySelector('dialog[open]')) lenis.stop();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);
}
`;

const HOOK_REVEAL = String.raw`
import { useEffect } from 'react';
import { gsap, prefersReducedMotion } from '../utils/motion.js';

/* Clip-path reveal for every ".rv" element inside the referenced container. */
export default function useReveal(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      scope.querySelectorAll('.rv').forEach((element) => {
        gsap.from(element, {
          clipPath: 'inset(100% 0 0 0)',
          duration: 1.3,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: element, start: 'top 80%' },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, [scopeRef]);
}
`;

const HOOK_COLLECTION = String.raw`
import { useCallback, useMemo, useState } from 'react';
import { BIRDS } from '../data/birds.js';
import { FILTERS } from '../data/filters.js';

export const PAGE_SIZE = 8;

const EMPTY_FILTERS = { query: '' };
FILTERS.forEach((filter) => {
  EMPTY_FILTERS[filter.key] = '';
});

/* Search, filter, sort and pagination state for the collection section. */
export default function useCollection() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortDir, setSortDir] = useState(1);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const setFilter = useCallback((key, value) => {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setLimit(PAGE_SIZE);
  }, []);

  const clear = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setLimit(PAGE_SIZE);
  }, []);

  const loadMore = useCallback(() => setLimit((current) => current + PAGE_SIZE), []);

  const results = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return BIRDS.filter(
      (bird) =>
        (bird.name + ' ' + bird.sci).toLowerCase().includes(query) &&
        FILTERS.every((filter) => !filters[filter.key] || filter.test(bird, filters[filter.key]))
    ).sort((a, b) => a.name.localeCompare(b.name) * sortDir);
  }, [filters, sortDir]);

  return {
    filters,
    setFilter,
    clear,
    sortDir,
    setSortDir,
    results,
    visible: results.slice(0, limit),
    hasMore: results.length > limit,
    loadMore,
  };
}
`;

const CONTEXT_BIRD = String.raw`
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
`;

const C_ANCHOR_LINK = String.raw`
import { scrollToTarget } from '../utils/scroll.js';

/* In-page link that scrolls smoothly (Lenis when available). */
export default function AnchorLink({ href, onNavigate, children, ...rest }) {
  const handleClick = (event) => {
    event.preventDefault();
    if (onNavigate) onNavigate();
    scrollToTarget(href);
  };

  return (
    <a {...rest} href={href} onClick={handleClick}>
      {children}
    </a>
  );
}
`;

const C_BIRD_IMAGE = String.raw`
import { useEffect, useState } from 'react';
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
  const [failed, setFailed] = useState(0);

  useEffect(() => {
    setFailed(0);
  }, [id, k, list]);

  if (!bird) return null;

  const total = list.length;
  const src = failed < total ? list[(k + failed) % total].url : fallbackSvg(bird);

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => {
        if (failed < total) setFailed((count) => count + 1);
      }}
    />
  );
}
`;

const C_BIRD_CARD = String.raw`
import BirdImage from './BirdImage.jsx';
import { useBirds } from '../context/BirdContext.jsx';
import { STATUS } from '../data/constants.js';
import { onEnter } from '../utils/keys.js';

export default function BirdCard({ bird, extra, k = 0 }) {
  const { favs, toggleFav, openBird } = useBirds();
  const isFav = favs.includes(bird.id);
  const open = () => openBird(bird.id);

  return (
    <article className="card" tabIndex={0} onClick={open} onKeyDown={onEnter(open)}>
      <div className="ph">
        <BirdImage id={bird.id} k={k} alt={bird.name} />
      </div>
      <div>
        <h3>{bird.name}</h3>
        <i>{bird.sci}</i>
        <br />
        {extra || STATUS[bird.st]}
      </div>
      <button
        className="fav"
        aria-label={'Favorite ' + bird.name}
        aria-pressed={isFav}
        onClick={(event) => {
          event.stopPropagation();
          toggleFav(bird.id);
        }}
      >
        {isFav ? '♥' : '♡'}
      </button>
    </article>
  );
}
`;

const C_BIRD_LIST = String.raw`
import BirdCard from './BirdCard.jsx';
import { getBird } from '../utils/birds.js';

/* A grid of cards for a list of bird ids, with an empty-state message. */
export default function BirdList({ ids, emptyMessage }) {
  const birds = ids.map(getBird).filter(Boolean);

  return (
    <div className="grid">
      {birds.length ? birds.map((bird) => <BirdCard key={bird.id} bird={bird} />) : <p>{emptyMessage}</p>}
    </div>
  );
}
`;

const C_MODAL = String.raw`
import { useEffect, useRef } from 'react';
import { pauseScroll, resumeScroll } from '../utils/scroll.js';

/* Controlled wrapper around the native <dialog> element.
   "open" decides visibility; "onClose" is called for Esc / native close. */
export default function Modal({ id, open, onClose, scrollKey, children }) {
  const ref = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (open) pauseScroll();
    else if (wasOpen.current) resumeScroll();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (open && ref.current) ref.current.scrollTop = 0;
  }, [open, scrollKey]);

  useEffect(
    () => () => {
      if (wasOpen.current) resumeScroll();
    },
    []
  );

  return (
    <dialog
      id={id}
      ref={ref}
      data-lenis-prevent="true"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
`;

const C_NAVBAR = String.raw`
import { useEffect, useState } from 'react';
import AnchorLink from './AnchorLink.jsx';

const LINKS = [
  ['#home', 'Home'],
  ['#explore', 'Explore'],
  ['#categories', 'Categories'],
  ['#gallery', 'Gallery'],
  ['#discover', 'Discover'],
  ['#about', 'About'],
];

export default function Navbar({ onSearch, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={scrolled ? 's' : ''}>
      <b>AVIAN</b>
      <div id="links" className={menuOpen ? 'o' : ''}>
        {LINKS.map(([href, label]) => (
          <AnchorLink key={href} href={href} onNavigate={() => setMenuOpen(false)}>
            {label}
          </AnchorLink>
        ))}
      </div>
      <button id="find" aria-label="Search" onClick={onSearch}>
        ⌕
      </button>
      <button id="theme" aria-label="Toggle theme" onClick={onToggleTheme}>
        ◐
      </button>
      <button id="menu" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        ☰
      </button>
    </nav>
  );
}
`;

const C_HERO = String.raw`
import { useEffect, useRef } from 'react';
import AnchorLink from './AnchorLink.jsx';
import BirdImage from './BirdImage.jsx';
import { gsap, prefersReducedMotion } from '../utils/motion.js';

export default function Hero() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.plate img', {
        yPercent: 12,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.from('h1 span', { y: 80, opacity: 0, stagger: 0.15, duration: 1.1, ease: 'power3.out' });
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (event) => {
    if (!titleRef.current || prefersReducedMotion()) return;
    gsap.to(titleRef.current, { x: (event.clientX / window.innerWidth - 0.5) * 18, duration: 1 });
  };

  return (
    <section id="home" className="dk" ref={sectionRef} onPointerMove={handlePointerMove}>
      <div>
        <h1 ref={titleRef}>
          <span>DISCOVER THE</span>
          <span>EXTRAORDINARY</span>
          <span>WORLD OF BIRDS.</span>
        </h1>
        <p>
          Explore the diversity, beauty and fascinating lives of birds from every corner of our planet.
        </p>
        <AnchorLink className="btn g" href="#explore">
          EXPLORE SPECIES
        </AnchorLink>
        <AnchorLink className="btn" href="#about">
          DISCOVER THE WILD
        </AnchorLink>
        <p style={{ marginTop: '3rem' }}>Scroll ↓</p>
      </div>
      <div className="plate">
        <BirdImage id="macaw" alt="Scarlet Macaw" eager />
      </div>
    </section>
  );
}
`;

const C_ABOUT = String.raw`
import { useRef } from 'react';
import BirdImage from './BirdImage.jsx';
import useReveal from '../hooks/useReveal.js';

export default function About() {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="about" className="split" ref={ref}>
      <div className="tall rv">
        <BirdImage id="owl" alt="Snowy Owl" />
      </div>
      <div>
        <h2>MORE THAN JUST BIRDS.</h2>
        <p>
          There are roughly 11,000 living bird species. Some cross oceans, some never leave the ground, and some
          can hover in front of a single flower. Their feathers, songs and habits record millions of years of
          adaptation.
        </p>
        <div className="small rv">
          <BirdImage id="hummingbird" alt="Hummingbird" />
        </div>
      </div>
    </section>
  );
}
`;

const C_CATEGORIES = String.raw`
import BirdImage from './BirdImage.jsx';
import { BIRDS } from '../data/birds.js';
import { CATEGORY_BLURBS, FEATURED_CATEGORIES } from '../data/constants.js';
import { hasCategory } from '../utils/birds.js';
import { onEnter } from '../utils/keys.js';

export default function Categories({ onPick }) {
  return (
    <section id="categories">
      <h2>Eight ways to be a bird</h2>
      <div className="grid cats">
        {FEATURED_CATEGORIES.map((category) => {
          const members = BIRDS.filter((bird) => hasCategory(bird, category));
          const cover = members[members.length - 1];
          if (!cover) return null;
          const pick = () => onPick(category);

          return (
            <article key={category} className="card" tabIndex={0} onClick={pick} onKeyDown={onEnter(pick)}>
              <div className="ph">
                <BirdImage id={cover.id} k={1} alt={category} />
              </div>
              <h3>{category}</h3>
              {CATEGORY_BLURBS[category]}. {members.length} species
            </article>
          );
        })}
      </div>
    </section>
  );
}
`;

const C_FEATURED = String.raw`
import BirdCard from './BirdCard.jsx';
import { BIRDS } from '../data/birds.js';

export default function FeaturedSpecies() {
  return (
    <section className="dk">
      <h2>Featured species</h2>
      <div className="grid feat">
        {BIRDS.slice(0, 12).map((bird) => (
          <BirdCard key={bird.id} bird={bird} />
        ))}
      </div>
    </section>
  );
}
`;

const C_COLLECTION = String.raw`
import { useState } from 'react';
import BirdCard from './BirdCard.jsx';
import { FILTERS } from '../data/filters.js';

/* "collection" comes from the useCollection() hook in App. */
export default function Collection({ collection, searchRef }) {
  const { filters, setFilter, clear, sortDir, setSortDir, results, visible, hasMore, loadMore } = collection;
  const [listView, setListView] = useState(false);

  return (
    <section id="explore">
      <h2>The collection</h2>
      <div className="bar">
        <input
          ref={searchRef}
          type="search"
          placeholder="Common or scientific name"
          aria-label="Search birds"
          value={filters.query}
          onChange={(event) => setFilter('query', event.target.value)}
        />
        {FILTERS.map((filter) => (
          <select
            key={filter.key}
            aria-label={filter.label}
            value={filters[filter.key]}
            onChange={(event) => setFilter(filter.key, event.target.value)}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ))}
        <select aria-label="Sort" value={String(sortDir)} onChange={(event) => setSortDir(Number(event.target.value))}>
          <option value="1">A to Z</option>
          <option value="-1">Z to A</option>
        </select>
        <button onClick={() => setListView((value) => !value)}>{listView ? 'Grid view' : 'List view'}</button>
        <button onClick={clear}>Clear filters</button>
      </div>
      <p aria-live="polite">{results.length} species</p>
      <br />
      <div className={listView ? 'grid list' : 'grid'}>
        {visible.length ? (
          visible.map((bird) => <BirdCard key={bird.id} bird={bird} />)
        ) : (
          <p>No birds match. Try clearing a filter.</p>
        )}
      </div>
      {hasMore && (
        <button className="btn" onClick={loadMore}>
          Load more
        </button>
      )}
    </section>
  );
}
`;

const C_ENDANGERED = String.raw`
import BirdCard from './BirdCard.jsx';
import { BIRDS } from '../data/birds.js';
import { STATUS, THREATS } from '../data/constants.js';

export default function Endangered() {
  return (
    <section className="dk">
      <h2>Birds we could lose</h2>
      <div className="grid">
        {BIRDS.filter((bird) => THREATS[bird.id]).map((bird) => {
          const [threat, action] = THREATS[bird.id];
          return (
            <BirdCard
              key={bird.id}
              bird={bird}
              extra={
                <>
                  <b>{STATUS[bird.st]}</b>. {bird.hab}.
                  <br />
                  Threats: {threat}.
                  <br />
                  Action: {action}.
                </>
              }
            />
          );
        })}
      </div>
    </section>
  );
}
`;

const C_BIRD_OF_THE_DAY = String.raw`
import { useState } from 'react';
import BirdImage from './BirdImage.jsx';
import { useBirds } from '../context/BirdContext.jsx';
import { BIRDS } from '../data/birds.js';
import { randomBird } from '../utils/birds.js';

const birdForToday = () => BIRDS[Math.floor(Date.now() / 864e5) % BIRDS.length];

export default function BirdOfTheDay() {
  const { openBird } = useBirds();
  const [bird, setBird] = useState(birdForToday);

  return (
    <section>
      <h2>Bird of the day</h2>
      <div className="split">
        <div className="tall">
          <BirdImage id={bird.id} alt={bird.name} />
        </div>
        <div>
          <h3>{bird.name}</h3>
          <i>{bird.sci}</i>
          <p>
            {bird.life}. {bird.hab}.
          </p>
          <p>{bird.fact}</p>
          <button className="btn g" onClick={() => openBird(bird.id)}>
            Explore
          </button>
          <button className="btn" onClick={() => setBird(randomBird())}>
            Another bird
          </button>
        </div>
      </div>
    </section>
  );
}
`;

const C_GALLERY = String.raw`
import { useMemo, useState } from 'react';
import BirdImage from './BirdImage.jsx';
import Lightbox from './Lightbox.jsx';
import { BIRDS } from '../data/birds.js';
import { CATEGORIES } from '../data/constants.js';
import { hasCategory } from '../utils/birds.js';
import { onEnter } from '../utils/keys.js';

/* "All" plus every category that has at least one bird. */
const FILTER_BUTTONS = ['', ...CATEGORIES].filter(
  (category) => !category || BIRDS.some((bird) => hasCategory(bird, category))
);

export default function Gallery() {
  const [category, setCategory] = useState('');
  const [lightIndex, setLightIndex] = useState(null);

  const shown = useMemo(
    () => (category ? BIRDS.filter((bird) => hasCategory(bird, category)) : BIRDS),
    [category]
  );

  return (
    <>
      <section id="gallery" className="dk">
        <h2>Gallery</h2>
        <div className="bar">
          {FILTER_BUTTONS.map((name) => (
            <button key={name || 'all'} onClick={() => setCategory(name)}>
              {name || 'All'}
            </button>
          ))}
        </div>
        <div className="mason">
          {shown.map((bird, index) => (
            <article
              key={bird.id}
              className="card"
              tabIndex={0}
              onClick={() => setLightIndex(index)}
              onKeyDown={onEnter(() => setLightIndex(index))}
            >
              <div className="ph">
                <BirdImage id={bird.id} k={2} alt={bird.name} />
              </div>
              {bird.name}
            </article>
          ))}
        </div>
      </section>
      {/* Rendered outside the dark section so the dialog uses the page theme. */}
      <Lightbox birds={shown} index={lightIndex} onChange={setLightIndex} onClose={() => setLightIndex(null)} />
    </>
  );
}
`;

const C_LIGHTBOX = String.raw`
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
`;

const C_COMPARE = String.raw`
import { useState } from 'react';
import { BIRDS } from '../data/birds.js';
import { STATUS } from '../data/constants.js';
import { getBird } from '../utils/birds.js';

const ROWS = [
  ['Lifespan', 'life'],
  ['Length', 'len'],
  ['Wingspan', 'wing'],
  ['Weight', 'wt'],
  ['Habitat', 'hab'],
  ['Diet', 'diet'],
  ['Status', 'st'],
];

export default function Compare() {
  const [picks, setPicks] = useState([BIRDS[0].id, BIRDS[1].id, '']);

  const setPick = (index, value) =>
    setPicks((current) => current.map((item, i) => (i === index ? value : item)));

  const selected = [...new Set(picks.filter(Boolean))].map(getBird).filter(Boolean);

  return (
    <section>
      <h2>Compare birds</h2>
      <p>Choose two or three.</p>
      <div className="bar">
        {picks.map((value, index) => (
          <select
            key={index}
            aria-label={'Bird ' + (index + 1)}
            value={value}
            onChange={(event) => setPick(index, event.target.value)}
          >
            <option value="">{index < 2 ? 'Choose a bird' : 'Optional third'}</option>
            {BIRDS.map((bird) => (
              <option key={bird.id} value={bird.id}>
                {bird.name}
              </option>
            ))}
          </select>
        ))}
      </div>
      <div className="wrap">
        {selected.length < 2 ? (
          <p>Choose at least two different birds.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th></th>
                {selected.map((bird) => (
                  <th key={bird.id}>{bird.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, key]) => (
                <tr key={key}>
                  <th>{label}</th>
                  {selected.map((bird) => (
                    <td key={bird.id}>{key === 'st' ? STATUS[bird.st] : bird[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
`;

const C_QUIZ = String.raw`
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
`;

const C_DISCOVER = String.raw`
import Quiz from './Quiz.jsx';
import BirdList from './BirdList.jsx';
import { useBirds } from '../context/BirdContext.jsx';

export default function Discover() {
  const { favs, seen } = useBirds();

  return (
    <section id="discover" className="dk">
      <h2>Who is this?</h2>
      <Quiz />
      <br />
      <h3>Your favorites</h3>
      <br />
      <BirdList ids={favs} emptyMessage="Tap ♡ on a bird to save it here." />
      <br />
      <h3>Recently viewed</h3>
      <br />
      <BirdList ids={seen} emptyMessage="Open a profile and it will appear here." />
    </section>
  );
}
`;

const C_CTA = String.raw`
import AnchorLink from './AnchorLink.jsx';
import BirdImage from './BirdImage.jsx';

export default function CallToAction() {
  return (
    <section id="cta">
      <BirdImage id="flamingo" alt="Flamingo" />
      <div>
        <h2>EVERY BIRD HAS A STORY.</h2>
        <p>Take a closer look at the extraordinary life around us.</p>
        <AnchorLink className="btn g" href="#explore">
          EXPLORE THE COLLECTION
        </AnchorLink>
      </div>
    </section>
  );
}
`;

const C_FOOTER = String.raw`
import AnchorLink from './AnchorLink.jsx';

export default function Footer() {
  return (
    <footer>
      <section className="dk">
        <h3>AVIAN</h3>
        <p>A digital bird encyclopedia for curious people.</p>
        <p>
          <AnchorLink href="#explore">Explore</AnchorLink> | <AnchorLink href="#categories">Categories</AnchorLink> |{' '}
          <AnchorLink href="#about">About</AnchorLink> | <a href="https://www.birdlife.org">Conservation</a>
        </p>
        <p>
          Data: compiled general reference figures; verify status at{' '}
          <a href="https://www.iucnredlist.org">
            <u>IUCN Red List</u>
          </a>
          . Images:{' '}
          <a href="https://commons.wikimedia.org">
            <u>Wikimedia Commons</u>
          </a>
          ; each profile links to the author and licence of its photos.
        </p>
      </section>
    </footer>
  );
}
`;

const C_BIRD_PROFILE = String.raw`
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
`;

/* ---------------------------------------------------------------------
 *  3. WRITE EVERYTHING
 * --------------------------------------------------------------------- */

async function main() {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const major = Number(process.versions.node.split('.')[0]);
  if (major < 18) {
    console.error('Node 18 or newer is required (you have ' + process.versions.node + ').');
    process.exit(1);
  }

  const ROOT = process.cwd();
  const birds = buildBirds();

  const birdsFile =
    '// AUTO-GENERATED by setup.js - the bird dataset.\n' +
    '// Fields: id, name, sci (scientific name), cats (comma-separated categories),\n' +
    '// st (status code), hab, diet, band (1-3 lifespan band), life, len, wing, wt,\n' +
    '// range, beh, rep, fact, col (colour of the illustrated placeholder).\n' +
    '// Toucan, hornbill, hummingbird, pheasant and peafowl have custom categories\n' +
    '// because they are not true songbirds / flightless birds.\n\n' +
    'export const BIRDS = ' +
    JSON.stringify(birds, null, 2) +
    ';\n';

  const files = [
    ['package.json', JSON.stringify(PACKAGE_JSON, null, 2) + '\n'],
    ['vite.config.mjs', VITE_CONFIG],
    ['index.html', INDEX_HTML],
    ['.gitignore', GITIGNORE],

    ['src/main.jsx', MAIN_JSX],
    ['src/App.jsx', APP_JSX],
    ['src/styles/global.css', GLOBAL_CSS],

    ['src/data/birds.js', birdsFile],
    ['src/data/constants.js', CONSTANTS_JS],
    ['src/data/filters.js', FILTERS_JS],

    ['src/utils/storage.js', UTILS_STORAGE],
    ['src/utils/birds.js', UTILS_BIRDS],
    ['src/utils/keys.js', UTILS_KEYS],
    ['src/utils/motion.js', UTILS_MOTION],
    ['src/utils/scroll.js', UTILS_SCROLL],
    ['src/utils/images.js', UTILS_IMAGES],
    ['src/utils/photos.js', UTILS_PHOTOS],

    ['src/hooks/useLocalStorage.js', HOOK_LOCAL_STORAGE],
    ['src/hooks/useHashRoute.js', HOOK_HASH_ROUTE],
    ['src/hooks/useBirdPhotos.js', HOOK_BIRD_PHOTOS],
    ['src/hooks/useSmoothScroll.js', HOOK_SMOOTH_SCROLL],
    ['src/hooks/useReveal.js', HOOK_REVEAL],
    ['src/hooks/useCollection.js', HOOK_COLLECTION],

    ['src/context/BirdContext.jsx', CONTEXT_BIRD],

    ['src/components/AnchorLink.jsx', C_ANCHOR_LINK],
    ['src/components/BirdImage.jsx', C_BIRD_IMAGE],
    ['src/components/BirdCard.jsx', C_BIRD_CARD],
    ['src/components/BirdList.jsx', C_BIRD_LIST],
    ['src/components/Modal.jsx', C_MODAL],
    ['src/components/Navbar.jsx', C_NAVBAR],
    ['src/components/Hero.jsx', C_HERO],
    ['src/components/About.jsx', C_ABOUT],
    ['src/components/Categories.jsx', C_CATEGORIES],
    ['src/components/FeaturedSpecies.jsx', C_FEATURED],
    ['src/components/Collection.jsx', C_COLLECTION],
    ['src/components/Endangered.jsx', C_ENDANGERED],
    ['src/components/BirdOfTheDay.jsx', C_BIRD_OF_THE_DAY],
    ['src/components/Gallery.jsx', C_GALLERY],
    ['src/components/Lightbox.jsx', C_LIGHTBOX],
    ['src/components/Compare.jsx', C_COMPARE],
    ['src/components/Quiz.jsx', C_QUIZ],
    ['src/components/Discover.jsx', C_DISCOVER],
    ['src/components/CallToAction.jsx', C_CTA],
    ['src/components/Footer.jsx', C_FOOTER],
    ['src/components/BirdProfile.jsx', C_BIRD_PROFILE],
  ];

  console.log('\nAVIAN scaffold -> ' + ROOT + '\n');

  let created = 0;
  let skipped = 0;
  for (const [relativePath, raw] of files) {
    const target = path.join(ROOT, ...relativePath.split('/'));
    if (fs.existsSync(target) && !FORCE) {
      console.log('  skipped (exists)  ' + relativePath);
      skipped += 1;
      continue;
    }
    const content = raw.replace(/^\r?\n/, '').replace(/\s*$/, '\n');
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, 'utf8');
    console.log('  created           ' + relativePath);
    created += 1;
  }

  console.log('\n' + created + ' file(s) written, ' + skipped + ' skipped.');
  if (skipped) console.log('Use "node setup.js --force" to overwrite existing files.');

  if (INSTALL) {
    console.log('\nRunning npm install ...\n');
    const { execSync } = await import('node:child_process');
    execSync('npm install', { stdio: 'inherit', cwd: ROOT });
    console.log('\nAll set. Start the dev server with:\n\n  npm run dev\n');
  } else {
    console.log('\nNext steps:\n\n  npm install\n  npm run dev\n');
  }
}

main().catch((error) => {
  console.error('\nSetup failed:', error.message);
  process.exit(1);
});
