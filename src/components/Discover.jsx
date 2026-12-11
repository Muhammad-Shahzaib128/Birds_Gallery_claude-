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
