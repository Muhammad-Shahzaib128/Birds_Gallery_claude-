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
