import Reveal from './Reveal.jsx';
import { tools } from '../data.js';
import icons from '../toolIcons.js';

const short = { SQL: 'SQL', 'REST APIs': 'API' };

export default function Tools() {
  return (
    <section className="section tools" id="tools">
      <div className="wrap">
        <Reveal className="section-head">
          <div><h2>Tools I<br />use.</h2></div>
          <p className="section-intro">The everyday stack behind the things I build, from writing code to shipping it live.</p>
        </Reveal>
        <div className="tool-groups">
          {tools.map((g) => (
            <Reveal as="div" className="tool-group" key={g.group}>
              <h3 className="mono">{g.group}</h3>
              <ul>{g.items.map((t) => <li key={t}>{icons[t] ? <img src={icons[t]} alt="" width="20" height="20" loading="lazy" draggable="false" /> : <b className="mono" aria-hidden="true">{short[t] || t.slice(0, 2)}</b>}{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
