import { useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import WhatIBuild from './components/WhatIBuild.jsx';
import Tools from './components/Tools.jsx';
import Projects from './components/Projects.jsx';
import Basketball from './components/Basketball.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Gallery from './components/Gallery.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import { caseStudies } from './data.js';
import CommandPalette from './components/CommandPalette.jsx';

export default function App() {
  const [ready, setReady] = useState(false);
  const [gallery, setGallery] = useState({ open: false, x: 0, y: 0 });
  const [study, setStudy] = useState({ open: false, slug: null, x: 0, y: 0 });
  const [palette, setPalette] = useState(false);
  const trigger = useRef(null);

  // open the basketball page; the circle grows from the click (or the centre of the element for keyboard use)
  const openGallery = useCallback((e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    trigger.current = el;
    const fromPointer = e.clientX || e.clientY;
    setGallery({ open: true, x: fromPointer ? e.clientX : r.left + r.width / 2, y: fromPointer ? e.clientY : r.top + r.height / 2 });
  }, []);
  const closeGallery = useCallback(() => {
    setGallery((g) => ({ ...g, open: false }));
    setTimeout(() => trigger.current && trigger.current.focus && trigger.current.focus(), 50);
  }, []);

  // case studies grow from the click too; with no pointer (keyboard, search) they grow from the element or the centre
  const openStudy = useCallback((slug, e) => {
    const el = e && e.currentTarget && e.currentTarget.getBoundingClientRect && e.currentTarget !== document.body ? e.currentTarget : null;
    const r = el ? el.getBoundingClientRect() : null;
    const fromPointer = e && (e.clientX || e.clientY);
    trigger.current = el;
    try { history.replaceState(null, '', '#case-' + slug); } catch (e) { /* address bar stays as it is */ }
    setStudy({
      open: true, slug,
      x: fromPointer ? e.clientX : r ? r.left + r.width / 2 : window.innerWidth / 2,
      y: fromPointer ? e.clientY : r ? r.top + r.height / 2 : window.innerHeight / 2,
    });
  }, []);
  const closeStudy = useCallback(() => {
    setStudy((s) => ({ ...s, open: false }));
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    setTimeout(() => trigger.current && trigger.current.focus && trigger.current.focus(), 50);
  }, []);
  const navigateStudy = useCallback((slug) => {
    try { history.replaceState(null, '', '#case-' + slug); } catch (e) { /* ignore */ }
    setStudy((s) => ({ ...s, slug }));
  }, []);

  // a link like /#case-muraho opens that case study, on first load and when clicked later
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#case-([a-z]+)$/);
      if (m && caseStudies[m[1]]) setStudy({ open: true, slug: m[1], x: window.innerWidth / 2, y: window.innerHeight / 2 });
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  // Ctrl K / Cmd K (or "/" outside a text field) opens the search, unless another full screen page is open
  useEffect(() => {
    const onKey = (e) => {
      const typing = e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]');
      const combo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
      const slash = e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
      if (!combo && !slash) return;
      if (document.querySelector('.gallery.open, .menu.open, .cs.open')) return;
      e.preventDefault();
      setPalette((p) => (combo ? !p : true));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Light deterrents against casual copying (not real security).
  useEffect(() => {
    const menu = (e) => e.preventDefault();
    const keys = (e) => {
      const k = e.key.toLowerCase();
      if (e.key === 'F12' || (e.ctrlKey && ['u', 's'].includes(k)) || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(k))) e.preventDefault();
    };
    document.addEventListener('contextmenu', menu);
    document.addEventListener('keydown', keys);
    return () => { document.removeEventListener('contextmenu', menu); document.removeEventListener('keydown', keys); };
  }, []);

  return (
    <div className={'app' + (ready ? ' ready' : '')}>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Nav onOpenSearch={() => setPalette(true)} />
      <Hero />
      <main>
        <About />
        <Skills onOpenGallery={openGallery} />
        <WhatIBuild />
        <Tools />
        <Projects onOpenStudy={openStudy} />
        <Basketball onOpenGallery={openGallery} />
        <Contact />
      </main>
      <Footer />
      <Gallery open={gallery.open} origin={gallery} onClose={closeGallery} />
      <CaseStudy open={study.open} slug={study.slug} origin={study} onClose={closeStudy} onNavigate={navigateStudy} />
      <CommandPalette open={palette} onClose={() => setPalette(false)} onOpenStudy={openStudy} onOpenGallery={openGallery} />
    </div>
  );
}
