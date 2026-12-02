import { useCallback, useEffect, useRef, useState } from 'react';
import { caseStudies, caseOrder } from '../data.js';

// Full screen case study. Opens with a circle that grows from the click, like the basketball page.
// Reads everything from caseStudies in data.js. "Next project" at the bottom moves on without closing.
export default function CaseStudy({ open, slug, origin, onClose, onNavigate }) {
  const root = useRef(null);
  const closeBtn = useRef(null);
  const [shown, setShown] = useState(slug || caseOrder[0]);
  const [ever, setEver] = useState(false);
  useEffect(() => { if (open) setEver(true); }, [open]);

  // keep the last project on screen while the panel closes
  useEffect(() => { if (slug) setShown(slug); }, [slug]);

  // back to the top when another project is opened
  useEffect(() => { if (root.current) root.current.scrollTop = 0; }, [shown]);

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => closeBtn.current && closeBtn.current.focus(), 400);
    const onKey = (e) => { if (e.key === 'Escape' && !document.querySelector('.palette.open')) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; };
  }, [open, onClose]);

  const onScroll = useCallback((e) => {
    const el = root.current, top = e.currentTarget.scrollTop;
    if (el) requestAnimationFrame(() => el.style.setProperty('--p', top));
  }, []);

  const s = caseStudies[shown];
  const next = caseStudies[caseOrder[(caseOrder.indexOf(shown) + 1) % caseOrder.length]];

  return (
    <div ref={root} className={'cs' + (open ? ' open' : '')} role="dialog" aria-modal="true" aria-label={'Case study: ' + s.titleLines.join(' ')}
      aria-hidden={!open} style={{ '--ox': origin.x + 'px', '--oy': origin.y + 'px', '--csa': s.accent }} onScroll={onScroll}>
      {ever && (
      <div className="cs-inner">
        <div className="gallery-top">
          <span className="brand">OLEYO NELSON</span>
          <button ref={closeBtn} className="menu-btn" type="button" onClick={onClose}>CLOSE ✕</button>
        </div>

        <div className="cs-kicker mono">{s.kicker}</div>
        <h2 className="cs-title" aria-label={s.titleLines.join(' ')}>
          {s.titleLines.map((line, i) => (
            <span key={line} className={i === 0 ? 'cs-l1' : 'cs-l2'} aria-hidden="true">{line}</span>
          ))}
        </h2>

        <p className="cs-summary">{s.summary}</p>

        <dl className="cs-meta">
          {s.meta.map(([k, v]) => (
            <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>

        <div className="cs-cols">
          <section className="cs-problem">
            <h3>The idea</h3>
            <p>{s.problem}</p>
          </section>
          <section className="cs-features">
            <h3>What I built</h3>
            <ul>
              {s.features.map((f) => (
                <li key={f.t}><strong>{f.t}</strong><span>{f.d}</span></li>
              ))}
            </ul>
          </section>
        </div>

        <div className="cs-foot">
          <div className="tags">{s.stack.map((t) => <span key={t}>{t}</span>)}</div>
          {s.links.length > 0 && (
            <div className="cs-links">
              {s.links.map((l) => (
                <a key={l.text} className="cta" href={l.href} {...(l.ext ? { target: '_blank', rel: 'noopener' } : { onClick: onClose })}>{l.text}</a>
              ))}
            </div>
          )}
        </div>

        <button type="button" className="cs-next" data-cursor="NEXT" onClick={() => onNavigate(next.slug)}>
          <span className="mono">Next project</span>
          <strong>{next.titleLines.join(' ')} <i aria-hidden="true">→</i></strong>
        </button>
      </div>
      )}
    </div>
  );
}
