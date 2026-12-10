import { reduceMotion } from '../hooks.js';

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  return (
    <footer>
      <span>© {new Date().getFullYear()} OLEYO NELSON</span>
      <button type="button" className="to-top mono" onClick={toTop} aria-label="Back to top">
        Back to top <span aria-hidden="true">↑</span>
      </button>
    </footer>
  );
}
