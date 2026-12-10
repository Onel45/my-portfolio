import Reveal from './Reveal.jsx';
import { whatIBuild } from '../data.js';
import toolIcons from '../toolIcons.js';

const icons = {
  // Browser window with toolbar, address bar and page content
  web: (
    <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
      <defs>
        <linearGradient id="wb-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f7f5" /><stop offset="1" stopColor="#c9d4ce" /></linearGradient>
        <linearGradient id="wb-bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#56645d" /><stop offset="1" stopColor="#3b4742" /></linearGradient>
        <linearGradient id="wb-hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3ddc97" /><stop offset="1" stopColor="#1b8f62" /></linearGradient>
      </defs>
      <rect x="3" y="7" width="42" height="34" rx="5" fill="url(#wb-body)" />
      <path d="M3 12a5 5 0 0 1 5-5h32a5 5 0 0 1 5 5v4H3z" fill="url(#wb-bar)" />
      <circle cx="8.5" cy="11.5" r="1.5" fill="#ff5f57" /><circle cx="13.5" cy="11.5" r="1.5" fill="#febc2e" /><circle cx="18.5" cy="11.5" r="1.5" fill="#28c840" />
      <rect x="23" y="9.5" width="18" height="4" rx="2" fill="#7b8a83" />
      <rect x="7" y="20" width="34" height="11" rx="2.5" fill="url(#wb-hero)" />
      <rect x="7" y="34" width="15" height="3.5" rx="1.750" fill="#9aa8a1" /><rect x="25" y="34" width="16" height="3.5" rx="1.750" fill="#b6c2bb" />
      <rect x="3" y="7" width="42" height="34" rx="5" fill="none" stroke="#ffffff" strokeOpacity=".35" />
    </svg>
  ),
  // Rack server with three units, drive slots and status lights
  server: (
    <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
      <defs>
        <linearGradient id="sv-unit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b7872" /><stop offset=".5" stopColor="#47524d" /><stop offset="1" stopColor="#2f3834" /></linearGradient>
      </defs>
      {[5, 18, 31].map((y, i) => (
        <g key={y}>
          <rect x="4" y={y} width="40" height="12" rx="2.5" fill="url(#sv-unit)" />
          <rect x="4.5" y={y + 0.5} width="39" height="11" rx="2" fill="none" stroke="#ffffff" strokeOpacity=".22" />
          <rect x="8" y={y + 3} width="14" height="2" rx="1" fill="#1d2420" /><rect x="8" y={y + 7} width="14" height="2" rx="1" fill="#1d2420" />
          <circle cx="34" cy={y + 6} r="1.7" fill={i === 1 ? '#febc2e' : '#3ddc97'} />
          <circle cx="34" cy={y + 6} r="3.2" fill={i === 1 ? '#febc2e' : '#3ddc97'} opacity=".25" />
          <rect x="38" y={y + 4} width="3" height="4" rx=".8" fill="#1d2420" />
        </g>
      ))}
    </svg>
  ),
  // Painter's palette with colour dabs
  design: (
    <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
      <defs>
        <linearGradient id="pl-wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e7c69b" /><stop offset="1" stopColor="#b98a58" /></linearGradient>
      </defs>
      <path d="M24 4C12 4 3 12.5 3 23.5 3 35 12 43 23 43c3.5 0 5-2 5-4.2 0-2.6-2.6-3.5-2.6-6 0-2.7 2.3-4.3 5.2-4.3H37c4.5 0 8-3.3 8-7.8C45 11.5 36 4 24 4z" fill="url(#pl-wood)" />
      <path d="M24 4C12 4 3 12.5 3 23.5 3 35 12 43 23 43c3.5 0 5-2 5-4.2 0-2.6-2.6-3.5-2.6-6 0-2.7 2.3-4.3 5.2-4.3H37c4.5 0 8-3.3 8-7.8C45 11.5 36 4 24 4z" fill="none" stroke="#fff" strokeOpacity=".4" />
      <circle cx="29.5" cy="31.5" r="3.2" fill="#1c2420" opacity=".85" />
      <circle cx="13" cy="19" r="3.6" fill="#ff5a5f" /><circle cx="21" cy="12.5" r="3.6" fill="#ffd23f" />
      <circle cx="31" cy="12.5" r="3.6" fill="#3ddc97" /><circle cx="38" cy="20" r="3.6" fill="#4c9aff" />
      <circle cx="12.5" cy="29.5" r="3.6" fill="#b57bff" />
      <circle cx="12" cy="17.8" r="1.1" fill="#fff" opacity=".55" /><circle cx="20" cy="11.3" r="1.1" fill="#fff" opacity=".55" />
      <circle cx="30" cy="11.3" r="1.1" fill="#fff" opacity=".55" /><circle cx="37" cy="18.8" r="1.1" fill="#fff" opacity=".55" />
    </svg>
  ),
};

export default function WhatIBuild() {
  return (
    <section className="section build" id="build">
      <div className="wrap">
        <Reveal className="build-head">
          <h2>What I <span>build.</span></h2>
          <p>I turn ideas into fast, dependable products that people enjoy using, from the screen to the system behind it.</p>
        </Reveal>
        <div className="build-grid">
          {whatIBuild.map((c) => (
            <Reveal as="article" className="build-card" key={c.title}>
              <div className="build-icon">
                {icons[c.icon]}
              </div>
              <h3>{c.title}</h3>
              <p className="build-text">{c.text}</p>
              <ul className="build-points">
                {c.points.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="build-stack">{c.stack.map((t) => <span key={t}>{toolIcons[t] && <img src={toolIcons[t]} alt="" width="16" height="16" loading="lazy" draggable="false" />}{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
