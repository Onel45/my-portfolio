import { useEffect, useRef } from 'react';
import { journey } from '../data.js';
import { reduceMotion } from '../hooks.js';
import Reveal from './Reveal.jsx';

const pics = {
  ...import.meta.glob('../assets/gallery/*.jpg', { eager: true, import: 'default' }),
  ...import.meta.glob('../assets/community/*.jpg', { eager: true, import: 'default' }),
};
const photo = (name) => pics['../assets/gallery/' + name + '.jpg'] || pics['../assets/community/' + name + '.jpg'];

// Scroll driven timeline: the green line fills as you read down, and each step lights up when the line reaches it.
export default function Timeline({ onOpenStudy }) {
  const list = useRef(null);

  useEffect(() => {
    const el = list.current;
    const items = [...el.querySelectorAll('.jr-item')];
    if (reduceMotion) {
      el.style.setProperty('--jp', 1);
      items.forEach((i) => i.classList.add('on'));
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.58;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--jp', Math.max(0, Math.min(1, (mid - r.top) / r.height)));
      items.forEach((i) => i.classList.toggle('on', i.querySelector('.jr-dot').getBoundingClientRect().top < mid));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="section journey" id="journey">
      <div className="wrap">
        <Reveal className="section-head">
          <div><h2>How I<br />got here.</h2></div>
          <p className="section-intro">A few stops that shaped how I think, play and build, in the order they matter to me.</p>
        </Reveal>
        <ol className="jr-list" ref={list}>
          <span className="jr-line" aria-hidden="true"><i /></span>
          {journey.map((s, k) => (
            <li className={'jr-item' + (k % 2 ? ' right' : '')} key={s.title}>
              <span className="jr-dot" aria-hidden="true" />
              <div className="jr-card">
                {photo(s.img) && <img src={photo(s.img)} alt={s.alt || s.title} loading="lazy" decoding="async" draggable="false" />}
                <div className="jr-tag mono">{s.tag}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.slug && (
                  <button type="button" className="work-more" data-cursor="READ" onClick={(e) => onOpenStudy(s.slug, e)}>
                    READ THE CASE STUDY <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
