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
