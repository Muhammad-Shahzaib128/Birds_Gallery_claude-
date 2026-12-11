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
