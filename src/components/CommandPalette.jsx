import { useEffect, useMemo, useRef, useState } from 'react';
import { navLinks, caseStudies, caseOrder, contacts } from '../data.js';

// the address and links come from the contacts list, so they only live in one place
const find = (icon) => contacts.find((c) => c.icon === icon) || {};
const EMAIL = find('email').sub || '';
const MAIL_HREF = find('email').href;

// Ctrl K (or Cmd K, or /) search: jump to a section, open a case study, or start a message.
export default function CommandPalette({ open, onClose, onOpenStudy, onOpenGallery }) {
  const input = useRef(null);
  const list = useRef(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [note, setNote] = useState('');

  const items = useMemo(() => {
    const go = (href) => () => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    const out = [];
    navLinks.forEach(([text, href]) => out.push({
      id: 'go-' + text, group: 'Go to', label: text.charAt(0) + text.slice(1).toLowerCase(), hint: 'Section', keys: text, run: go(href),
    }));
    out.push({ id: 'go-journey', group: 'Go to', label: 'Journey', hint: 'Section', keys: 'journey timeline story how i got here', run: go('#journey') });
    caseOrder.forEach((slug) => {
      const s = caseStudies[slug];
      out.push({
        id: 'cs-' + slug, group: 'Projects', label: s.titleLines.join(' ').replace(/\.$/, '').toLowerCase().replace(/(^|\s)\w/g, (m) => m.toUpperCase()),
        hint: 'Case study', keys: s.kicker + ' ' + s.stack.join(' '), run: (e) => onOpenStudy(slug, e),
      });
    });
    out.push(
      { id: 'live', group: 'Projects', label: 'Muraho Live, the live app', hint: 'Opens a new tab', keys: 'muraho live kinyarwanda voice hackathon', ext: 'https://muraho-live.apps.thalesops.com/' },
      { id: 'photos', group: 'Do', label: 'See the basketball photos', hint: 'Gallery', keys: 'basketball gallery pictures court', run: (e) => onOpenGallery(e) },
      { id: 'email', group: 'Do', label: 'Send me an email', hint: EMAIL, keys: 'email mail contact message', ext: MAIL_HREF },
      { id: 'copy', group: 'Do', label: 'Copy my email address', hint: 'Copy', keys: 'copy email address clipboard', copy: true },
      { id: 'wa', group: 'Do', label: 'Message me on WhatsApp', hint: 'Opens a new tab', keys: 'whatsapp chat phone', ext: find('whatsapp').href },
      { id: 'ig', group: 'Do', label: 'Instagram', hint: find('instagram').sub, keys: 'instagram social', ext: find('instagram').href },
      { id: 'dc', group: 'Do', label: 'Discord', hint: 'Opens a new tab', keys: 'discord social', ext: find('discord').href },
    );
    return out;
  }, [onOpenStudy, onOpenGallery]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((it) => { const hay = (it.label + ' ' + it.keys + ' ' + it.group).toLowerCase(); return words.every((w) => hay.includes(w)); });
  }, [items, query]);

  useEffect(() => { setActive(0); }, [query, open]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery(''); setNote('');
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => input.current && input.current.focus(), 60);
    return () => { clearTimeout(t); document.documentElement.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const el = list.current && list.current.querySelector('[aria-selected="true"]');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [active, results]);

  const run = (it, e) => {
    if (!it) return;
    if (it.copy) {
      const done = (ok) => setNote(ok ? 'Copied ' + EMAIL : 'Could not copy. Use the contact section.');
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(EMAIL).then(() => done(true), () => done(false));
      else done(false);
      return;
    }
    const point = e && (e.clientX || e.clientY) ? { clientX: e.clientX, clientY: e.clientY } : { clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 };
    onClose();
    if (it.ext) {
      if (it.ext.startsWith('mailto:')) window.location.href = it.ext;
      else window.open(it.ext, '_blank', 'noopener');
      return;
    }
    setTimeout(() => it.run && it.run({ ...point, currentTarget: document.body }), 30);
  };

  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (results.length ? (a + 1) % results.length : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(results[active]); }
    else if (e.key === 'Tab') { e.preventDefault(); }
  };

  let lastGroup = '';
  return (
    <div className={'palette' + (open ? ' open' : '')} aria-hidden={!open} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="palette-box" role="dialog" aria-modal="true" aria-label="Search the site" onKeyDown={onKey}>
        <div className="palette-search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z" fill="currentColor" /></svg>
          <input ref={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the site"
            role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={results[active] ? 'pal-' + results[active].id : undefined}
            aria-label="Search" autoComplete="off" spellCheck="false" />
          <button type="button" className="palette-x mono" onClick={onClose} aria-label="Close search">ESC</button>
        </div>
        <ul className="palette-list" id="palette-list" role="listbox" ref={list}>
          {results.length === 0 && <li className="palette-empty" role="presentation">Nothing matches "{query}". Try "projects" or "email".</li>}
          {results.map((it, i) => {
            const head = it.group !== lastGroup; lastGroup = it.group;
            return (
              <li key={it.id} role="presentation">
                {head && <div className="palette-group mono" role="presentation">{it.group}</div>}
                <div id={'pal-' + it.id} role="option" aria-selected={i === active} className={'palette-item' + (i === active ? ' on' : '')}
                  onMouseMove={() => active !== i && setActive(i)} onClick={(e) => run(it, e)}>
                  <span>{it.label}</span><em className="mono">{it.hint}</em>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="palette-foot mono" aria-live="polite">
          {note || <><span>↑↓ choose</span><span>Enter open</span><span>Esc close</span></>}
        </div>
      </div>
    </div>
  );
}
