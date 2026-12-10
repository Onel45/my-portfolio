import Reveal from './Reveal.jsx';

export default function Basketball({ onOpenGallery }) {
  return (
    <section className="basketball">
      <Reveal className="wrap">
        <div>
          <h2>Think like a builder.<br />Play like a teammate.</h2>
          <p className="bb-line">I play professional basketball for the University of Kigali men’s team in the Rwanda Versity League and D2.</p>
        </div>
        <div className="cta-row">
          <button className="cta" type="button" data-cursor="VIEW" onClick={onOpenGallery}>SEE THE PHOTOS ↗︎</button>
          <a className="cta" href="#contact">LET'S TALK BASKETBALL ↗︎</a>
        </div>
      </Reveal>
    </section>
  );
}
