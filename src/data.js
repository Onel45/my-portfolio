export const navLinks = [
  ['HOME', '#home'], ['ABOUT', '#about'], ['SKILLS', '#skills'], ['PROJECTS', '#projects'], ['CONTACT', '#contact'],
];

export const skills = [
  { title: 'Programming', text: 'Building a strong foundation in computer science and software development.' },
  { title: 'Web Experiences', text: 'Exploring clean interfaces, responsive layouts, and interactive websites.' },
  { title: 'UI/UX Design', text: 'Designing clear, intuitive interfaces and experiences that feel good to use.' },
  { title: 'Problem Solving', text: 'Breaking big challenges into smaller, practical steps.' },
  { title: 'Basketball', text: 'Playing professionally for the University of Kigali men’s team in the Rwanda Versity League and D2.', gallery: true },
];

export const languages = [
  ['JavaScript', 'Logic & interactivity'],
  ['CSS', 'Styling & layout'],
  ['Python', 'Scripting & backend'],
  ['Java', 'Core programming'],
  ['HTML', 'Structure & markup'],
];

export const communityTags = [
  { text: 'OPEN SOURCE KIGALI ↗', href: 'https://guild.host/open-source-kigali', ext: true },
  { text: 'GOOGLE STUDENT DEVELOPERS ↗', href: 'https://gdsc.community.dev/', ext: true },
  { text: 'MAJOR LEAGUE HACKING (MLH) ↗', href: 'https://mlh.com/about', ext: true },
  { text: 'CONNECT WITH ME ↗', href: '#contact' },
];

export const playgroundTags = [
  { text: 'COMPUTER SCIENCE ↗', href: '#about' },
  { text: 'EXPERIMENTS ↗', href: '#my-work' },
  { text: 'LEARNING ↗', href: '#skills' },
];

export const work = [
  {
    slug: 'tcc',
    title: 'The Canadian Chef (TCC) App',
    text: "A mobile first food ordering app I designed for the restaurant The Canadian Chef, inspired by kfc.rw and built around the restaurant's real menus and price lists.",
    bullets: [
      'Menu browsing with category chips, search and filters',
      'Item detail pages with quantity stepper and Add to Cart',
      'Mobile money checkout',
      'Separate kitchen screen that displays incoming orders',
    ],
    tags: ['JAVASCRIPT', 'HTML', 'CSS'],
  },
  {
    slug: 'sobanukirwa',
    title: 'Sobanukirwa',
    text: 'An open source, mobile first web app that explains Rwandan legal and administrative documents in plain language, in Kinyarwanda, English or French. Built for Hacktoberfest Hack Day Kigali 2026.',
    bullets: [
      'Explains a document in the language you choose',
      'Two one tap demo documents: a lease and a tax letter',
      'Installable on a phone like an app',
    ],
    tags: ['HACK DAY', 'OPEN SOURCE', 'NEXT.JS'],
  },
  {
    slug: 'muraho',
    title: 'Muraho Live',
    text: 'A real time bilingual (English and Kinyarwanda) voice interface for everyday situations in Kigali, like hailing a moto taxi, bargaining at Kimironko market and paying with MTN MoMo. I built it during a hackathon.',
    bullets: [
      'Kigali Street Translator: type an English phrase and get a street style Kinyarwanda translation with live pronunciation',
      'Ready made phrases for moto rides, market prices and mobile payments',
      'Transcribes only when active, and personal audio is not stored',
    ],
    tags: ['HACKATHON', 'KINYARWANDA', 'VOICE'],
    link: { text: 'OPEN MURAHO LIVE ↗', href: 'https://muraho-live.apps.thalesops.com/', ext: true },
  },
  {
    slug: 'portfolio',
    title: 'This Portfolio',
    text: "The site you're on: a responsive, animated personal portfolio I designed and coded by hand, with safe area support for modern phones.",
    bullets: [
      'Responsive on phones, tablets and desktops',
      'Scroll animations and reduced motion support',
      'Direct contact links to WhatsApp, Instagram, Discord and email',
    ],
    tags: ['REACT', 'JAVASCRIPT', 'CSS'],
    link: { text: 'GET IN TOUCH ↗', href: '#contact' },
  },
];

// LinkedIn and GitHub still point to the generic home pages: replace with your profile URLs.
export const contacts = [
  { label: 'Email me', sub: 'oleyonelson88@gmail.com', href: 'mailto:oleyonelson88@gmail.com', aria: 'Email', icon: 'email' },
  { label: 'WhatsApp', sub: '+250 796 696 874', href: 'https://wa.me/250796696874', aria: 'WhatsApp', icon: 'whatsapp', ext: true, wa: true },
  { label: 'LinkedIn', href: '' /* paste your LinkedIn profile link here to show this row */, aria: 'LinkedIn', icon: 'linkedin', ext: true },
  { label: 'GitHub', href: '' /* paste your GitHub profile link here to show this row */, aria: 'GitHub', icon: 'github', ext: true },
  { label: 'Instagram', sub: '@showtimeyeyo', href: 'https://www.instagram.com/showtimeyeyo/?utm_source=ig_web_button_share_sheet', aria: 'Instagram', icon: 'instagram', ext: true },
  { label: 'Discord', href: 'https://discord.com/users/1245124336944152686', aria: 'Discord', icon: 'discord', ext: true },
];

// Photos live in src/assets/gallery (basketball-1.jpg ... basketball-6.jpg). Edit captions and descriptions here.
// `file` is the number in the file name; the order below is the order they appear on the page.
export const gallery = [
  { file: 6, caption: 'Arena day', alt: 'Two players pose together inside an arena' },
  { file: 1, caption: 'Studio day', alt: 'A player in a grey ASK jersey holds a basketball and points at the camera' },
  { file: 2, caption: 'Good company', alt: 'Two players smile and flash peace signs on an outdoor court' },
  { file: 3, caption: 'Studio session', alt: 'A player in a grey ASK jersey sits on the studio floor with a basketball' },
  { file: 4, caption: 'Bench erupts', alt: 'Teammates celebrate on the bench during a game' },
  { file: 5, caption: 'Game face', alt: 'A player in a grey ASK jersey is filmed close up after a game' },
];

// Case studies: opened from the work cards and the Ctrl K search.
// Add screenshots later by extending a study with more fields; the page reads only what is here.
export const caseStudies = {
  tcc: {
    slug: 'tcc',
    kicker: 'App design · Food ordering',
    titleLines: ['THE CANADIAN', 'CHEF.'],
    accent: '#ff5a4f',
    meta: [['Role', 'Designer and developer'], ['Type', 'Food ordering app'], ['For', 'The Canadian Chef restaurant']],
    summary: "A mobile first ordering app for the restaurant The Canadian Chef (TCC), built around the restaurant's real menus, price lists and brand colours.",
    problem: 'The restaurant serves fried chicken meals, burgers, shawarma and family buckets around the clock, with free delivery. I wanted ordering to feel as quick and clear as the big food apps, using the real menu instead of placeholder dishes.',
    features: [
      { t: 'Easy menu browsing', d: 'Category chips, search and filters so a hungry customer finds a meal in a few taps.' },
      { t: 'Clear item pages', d: 'Each dish has its own page with a quantity stepper and an Add to Cart button.' },
      { t: 'Mobile money checkout', d: 'Payment goes through mobile money to the same number as the restaurant order line.' },
      { t: 'Kitchen screen', d: 'A separate screen for the kitchen that shows incoming orders as they arrive.' },
      { t: "The restaurant's own look", d: 'Black, red and yellow from the real posters, with the Good Food Good Mood tagline.' },
    ],
    stack: ['JAVASCRIPT', 'HTML', 'CSS'],
    links: [],
  },
  sobanukirwa: {
    slug: 'sobanukirwa',
    kicker: 'Hack Day · Open source',
    titleLines: ['SOBANUKIRWA.'],
    accent: '#6ea8ff',
    meta: [['Role', 'Designer and developer'], ['Type', 'Web app (PWA)'], ['Event', 'Hacktoberfest Hack Day Kigali 2026']],
    summary: 'An open source, mobile first web app that explains Rwandan legal and administrative documents in plain language, in Kinyarwanda, English or French.',
    problem: 'Leases, tax letters and official notices are written in dense language that many people struggle to follow, and a misunderstood document can be costly. The idea: point at a document and get a clear explanation in the language you are most comfortable with.',
    features: [
      { t: 'Three languages', d: 'Explanations in Kinyarwanda, English or French, chosen by the reader.' },
      { t: 'Plain language answers', d: 'What the document says and what it asks of you, without legal jargon.' },
      { t: 'One tap demos', d: 'Two ready examples, a lease and a tax letter from the revenue authority, so anyone can try it at once.' },
      { t: 'Private by design', d: 'Built so documents are not kept after they are explained.' },
      { t: 'Installable', d: 'Works like an app on a phone and is open source under the MIT licence.' },
    ],
    stack: ['NEXT.JS', 'TAILWIND', 'AI', 'PWA'],
    links: [],
  },
  muraho: {
    slug: 'muraho',
    kicker: 'Hackathon · Voice',
    titleLines: ['MURAHO', 'LIVE.'],
    accent: '#3ddc97',
    meta: [['Role', 'Developer'], ['Type', 'Voice interface'], ['Built at', 'A hackathon']],
    summary: 'A real time bilingual voice interface, English and Kinyarwanda, for everyday situations in Kigali.',
    problem: 'Daily life in Kigali moves fast: hailing a moto taxi, bargaining at Kimironko market, paying with MTN MoMo. Textbook translations miss how people actually speak on the street, so I built a translator that sounds like the street.',
    features: [
      { t: 'Kigali Street Translator', d: 'Type an English phrase and get a street style Kinyarwanda translation with live pronunciation.' },
      { t: 'Ready made phrases', d: 'Common moments covered: moto rides, market prices and mobile payments.' },
      { t: 'Respects privacy', d: 'It transcribes only while active, and personal audio is not stored.' },
    ],
    stack: ['HACKATHON', 'KINYARWANDA', 'VOICE'],
    links: [{ text: 'OPEN MURAHO LIVE ↗', href: 'https://muraho-live.apps.thalesops.com/', ext: true }],
  },
  portfolio: {
    slug: 'portfolio',
    kicker: 'Personal project · Web',
    titleLines: ['THIS', 'PORTFOLIO.'],
    accent: '#3ddc97',
    meta: [['Role', 'Designer and developer'], ['Type', 'Personal website'], ['Made with', 'React']],
    summary: 'The site you are on: a responsive, animated personal portfolio that I designed and coded myself.',
    problem: 'A portfolio should feel like the person behind it. I wanted mine to be fast, to work on every device, from small phones to foldables, and to have some personality.',
    features: [
      { t: 'Every device', d: 'Works on phones, tablets, desktops, phones with a notch and foldables, with sideways swipe rows on small screens.' },
      { t: 'Motion with care', d: 'Scroll animations and an interactive About section, and everything calms down for people who prefer less motion.' },
      { t: 'Basketball gallery', d: 'A full screen photo page that opens from the basketball section.' },
      { t: 'Find anything fast', d: 'A Ctrl K search that jumps to any section, opens a project or starts a message.' },
      { t: 'Local fonts', d: 'The fonts are bundled with the site, so nothing loads from outside.' },
    ],
    stack: ['REACT', 'VITE', 'JAVASCRIPT', 'CSS'],
    links: [{ text: 'GET IN TOUCH ↗', href: '#contact' }],
  },
};

export const caseOrder = ['tcc', 'sobanukirwa', 'muraho', 'portfolio'];

// Journey timeline. Order is top to bottom. Edit the words, add a "when" (for example '2026') or an "img" key freely.
// img is the name of a photo in src/assets/gallery or src/assets/community, without .jpg. slug opens a case study.
export const journey = [
  {
    tag: 'Where it started',
    title: 'Studying computer science',
    text: 'Learning how things work, and picking up JavaScript, Python, Java, HTML and CSS along the way.',
  },
  {
    tag: 'On the court',
    title: 'Playing professional basketball',
    text: 'For the University of Kigali men’s team in the Rwanda Versity League and D2. The discipline and teamwork carry straight into how I build.',
    img: 'basketball-6',
    alt: 'Two players pose together inside an arena',
  },
  {
    tag: 'Community',
    title: 'Joining the communities',
    text: 'Open Source Kigali, Google Student Developers and MLH. Learning in public, next to people who love building.',
    img: 'community-3',
    alt: 'Open Source Kigali community members gathered outside a building next to the community banner',
  },
  {
    tag: 'Hackathon',
    title: 'Building Muraho Live',
    text: 'A real time voice interface in English and Kinyarwanda for everyday life in Kigali, built in a hackathon.',
    slug: 'muraho',
  },
  {
    tag: 'Hack Day · 2026',
    title: 'Sobanukirwa',
    text: 'An open source web app that explains Rwandan legal and administrative documents in plain language, made for Hacktoberfest Hack Day Kigali 2026.',
    slug: 'sobanukirwa',
  },
  {
    tag: 'Product design',
    title: 'Designing The Canadian Chef app',
    text: 'A food ordering app built around a real restaurant’s menus, prices and brand.',
    slug: 'tcc',
  },
  {
    tag: 'Now',
    title: 'This portfolio, and whatever comes next',
    text: 'Designing and coding my own site, and always looking for the next thing worth building.',
    slug: 'portfolio',
  },
];
