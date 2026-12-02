import { navLinks } from '../data.js';

export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} OLEYO NELSON</span>
      <nav className="foot-nav" aria-label="Footer">
        {navLinks.filter(([text]) => text !== 'HOME').map(([text, href]) => <a key={text} href={href}>{text.charAt(0) + text.slice(1).toLowerCase()}</a>)}
        <a href="#journey">Journey</a>
        <a href="#case-tcc">The Canadian Chef</a>
        <a href="#case-sobanukirwa">Sobanukirwa</a>
        <a href="#case-muraho">Muraho Live</a>
      </nav>
      <span>DESIGNED WITH INTENTION · BUILT TO GROW ↗</span>
    </footer>
  );
}
