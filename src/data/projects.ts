import type { ImageMetadata } from 'astro';
import lannaNight from '../assets/projects/lanna-hero-night-skyline.webp';
import lannaDusk from '../assets/projects/lanna-hero-dusk-balcony.webp';
import lannaInterior from '../assets/projects/lanna-hero-interior.webp';
import lannaDirectory from '../assets/projects/lanna-building-directory.webp';
import lannaProfile from '../assets/projects/lanna-building-icon.webp';
import aylaHome from '../assets/projects/ayla-simone-home.webp';
import aylaMusic from '../assets/projects/ayla-simone-music.webp';
import aylaBio from '../assets/projects/ayla-simone-bio.webp';
import aylaBio2 from '../assets/projects/ayla-simone-bio-2.webp';
import aylaShows from '../assets/projects/ayla-simone-shows.webp';
import goodfindHome from '../assets/projects/goodfind-home-desktop.jpg';
import malachiteHero from '../assets/projects/malachite-hero.webp';
import malachitePhone from '../assets/projects/malachite-phone.webp';
import malachiteMenu from '../assets/projects/malachite-menu.webp';
import malachiteReserve from '../assets/projects/malachite-reserve.webp';
import malachiteHost from '../assets/projects/malachite-host.webp';
import malachiteBrand from '../assets/projects/malachite-brand.webp';
import neuroHome from '../assets/projects/neurotype-home.webp';
import neuroReader from '../assets/projects/neurotype-reader.webp';
import neuroDarkLens from '../assets/projects/neurotype-lens-dark.webp';
import neuroEditorialCover from '../assets/projects/neurotype-editorial-cover.webp';
import pfVertical from '../assets/projects/plan-figure-vertical.webp';
import pfLaptop from '../assets/projects/plan-figure-laptop.webp';
import pfHome from '../assets/projects/plan-figure-home.webp';
import pfTasks from '../assets/projects/plan-figure-tasks.webp';
import pfCalc from '../assets/projects/plan-figure-calc.webp';
import pfNotes from '../assets/projects/plan-figure-notes.webp';
import neuroFilm from '../assets/projects/neurotype-film.webp';
import neuroPhones from '../assets/projects/neurotype-phone-pair.webp';
import goodfindDevices from '../assets/projects/goodfind-devices.webp';
import goodfindVertical from '../assets/projects/goodfind-vertical.webp';
import malachiteDevices from '../assets/projects/malachite-devices.webp';
import malachiteFlow from '../assets/projects/malachite-flow.webp';
import neuroVertical from '../assets/projects/neurotype-vertical.webp';

export type Shot = { src: ImageMetadata; alt: string; caption?: string; wide?: boolean /* spans the full row */ };
/** A silent vertical clip in public/video. It downloads only when scrolled into view. */
export type Clip = { src: string; poster: ImageMetadata; label: string; caption: string; wide?: { src: string; poster: ImageMetadata } };

/** Used by the work filter. */
export type Category = 'websites' | 'apps';
export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'websites', label: 'Websites' },
  { id: 'apps', label: 'Apps' },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  kind: string; // e.g. "Live client site"
  category: Category;
  role: string;
  year: string;
  stack?: string[]; // "Built with" on the case study; omitted where the platform isn't confirmed
  coverPosition?: string; // CSS object-position for the card image
  labelRight?: boolean; // card label on the right, when the cover has a logo top left
  hero?: Shot; // wide image for the case-study header; defaults to cover
  preview?: Shot; // plain screenshot for the browser frame on the home page, when the hero is a device mockup
  deviceHero?: boolean; // hero already shows devices, so skip the browser frame around it
  phoneShots?: boolean; // tall phone screenshots: shown four across
  chip: { name: string; code: string; swatch: string; ink: string };
  summary: string;
  outcome: string; // one line for the card; facts only
  tags: string[];
  live?: string;
  repo?: string;
  cover: Shot;
  shots: Shot[];
  video?: Clip;
  caseStudy: {
    context: string;
    needs: { title: string; body: string }[];
    constraints: string[];
    flow: string[]; // simple data-flow / page-flow steps for the diagram
    lessons: string[]; // shown as "Approach": design decisions, not claimed results
  };
  // TODO fields Ayla should fill before launch; listed in README.
  todo?: string[];
};

export const projects: Project[] = [
  {
    slug: 'malachite',
    title: 'Malachite',
    subtitle: 'Restaurant and cocktail lounge',
    kind: 'Concept site, live demo',
    category: 'websites',
    role: 'Brand, art direction, copy, UI design and front end',
    year: '2026',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'SVG', 'Vercel'],
    chip: { name: 'MALACHITE', code: 'AB 19-5420', swatch: 'linear-gradient(160deg,#0a0907,#1e7a5e 55%,#c9a55b)', ink: '#fff' },
    summary:
      'A site for a wood-fired kitchen and late-night lounge: live open or closed status, a menu where each dish lights up in its photo, four-step booking, and a host stand for staff.',
    outcome: 'Open now, next free table and the menu, within seconds.',
    tags: ['Brand system', 'Booking flow', 'Interactive menu', 'Local SEO'],
    live: 'https://malachite-demo-sigma.vercel.app/',
    repo: 'https://github.com/spacegray/-Malachite-Restaurant',
    cover: { src: malachitePhone, alt: 'Malachite on a phone: a gold vaulted dining room with a chandelier, the headline and an Opens 5 pm today status line' },
    hero: { src: malachiteDevices, alt: 'Malachite on a desktop, tablet and phone: the firelit home page, the reservation calendar and the photo menu' },
    preview: { src: malachiteHero, alt: 'Malachite home page: a gold-tiled vaulted dining room, the headline "Dinner by firelight. Drinks till late." and a Tonight card with hours and the next free table' },
    shots: [
      { src: malachiteFlow, wide: true, alt: 'Six phone screens in order: first look, photo menu, pick a date, pick a time, your details and confirmed', caption: 'From first look to a booked table on a phone' },
      { src: malachiteMenu, alt: 'Dinner menu with Charred octopus highlighted: the plate glows in the photo under a gold label with its price', caption: 'Hover or tap a dish and it lights up in the photo' },
      { src: malachiteReserve, alt: 'Reservation section with a month calendar, a grid of times and a guest details form', caption: 'Four-step booking with live availability' },
      { src: malachiteHost, alt: 'Host stand with covers by time, guest status controls and the reservation list', caption: 'Host stand: covers by time, seated and no-show, CSV export' },
      { src: malachiteBrand, alt: 'Brand kit page with color swatches, type specimens and button components', caption: 'Built-in brand kit with contrast checked at build time' },
    ],
    caseStudy: {
      context:
        'Guests looking at a restaurant site on their phone want three answers: is it open, can I get a table, and what does the food look like. Malachite answers all three on the first screen, then sells the evening.',
      needs: [
        { title: '"Are you open?" answered first', body: 'A live Tonight card shows kitchen hours, bar hours and the next free table, calculated in the restaurant’s time zone.' },
        { title: 'A menu that shows the food', body: 'Hover, focus or tap any of 20 linked dishes and drinks, and that plate or glass lights up in the photo with its name and price.' },
        { title: 'Booking without friction', body: 'Date, time, details, confirmed. Parties of seven or more are guided to private dining, and guests can add the booking to their calendar.' },
        { title: 'Content the owner can change', body: 'Menu, hours, events and themes live in typed data files. Change a price once and the menu, booking slots and search data all update.' },
      ],
      constraints: [
        'A concept for a fictional restaurant, so bookings are stored in the browser. The README documents what a real launch would connect.',
        'No UI framework: every interaction is a small TypeScript module, to keep pages fast.',
        'Layout tested from 320 px phones to 2560 px displays, with full keyboard and screen reader support.',
      ],
      flow: ['Opening hours data', 'Live status', 'Menu spotlight', 'Booking flow', 'Host stand'],
      lessons: [
        'One source of truth for hours drives the status line, the booking slots and the search engine data, so they can never disagree.',
        'Dish highlights are SVG paths traced to each plate, not boxes, so the photo stays the hero.',
        'Every feature started as a reviewed mockup before any code.',
      ],
    },
  },
  {
    slug: 'real-estate-website',
    title: 'Luxury Real Estate Website',
    subtitle: 'Lanna Parker, JD · Downtown San Diego',
    kind: 'Live client site',
    category: 'websites',
    role: 'Brand direction, web design, copy and development',
    year: '2025–2026',
    coverPosition: 'center',
    chip: { name: 'GOLD SATIN', code: 'AB 16-1144', swatch: 'linear-gradient(160deg,#3a2c1e,#d7b77a 50%,#1e1812)', ink: '#fff' },
    summary:
      'A custom real estate website for Lanna Parker, JD, with a cinematic landing page, MLS-connected property search, a downtown building directory, neighborhood guides and a cohesive luxury brand kit.',
    outcome: 'Explore downtown San Diego by property, building or neighborhood.',
    tags: ['MLS / IDX integration', 'Brand kit', 'Local SEO', 'Responsive design'],
    live: 'https://downtownlannabrown.com/',
    cover: { src: lannaNight, alt: 'Lanna Parker’s homepage with a downtown San Diego skyline, branded navigation and property search' },
    hero: { src: lannaNight, alt: 'Full landing page design for Lanna Parker, showing the city at night, agent branding and property search', caption: 'Landing page: cinematic city imagery, cohesive branding and property search above the fold.' },
    shots: [
      { src: lannaDusk, alt: 'Homepage at dusk with city views, branded navigation and a property search panel', caption: 'Landing page · video hero at dusk.' },
      { src: lannaInterior, alt: 'Homepage video hero showing a contemporary interior and the property search controls', caption: 'Landing page · interior frame from the moving hero.' },
      { src: lannaDirectory, alt: 'Downtown San Diego Building Directory with an architectural hero and featured building grid', caption: 'Building directory · location-focused browsing and featured buildings.' },
      { src: lannaProfile, alt: 'Building profile with architectural photography, building overview, quick facts, image gallery and contact actions', caption: 'Building profile · reusable layout, photography, facts and inquiry actions.' },
    ],
    caseStudy: {
      context:
        'Lanna Parker, JD, specializes in downtown San Diego real estate. I listened to her vision and designed a website that reflects her style and business needs. Buyers can discover the character of a neighborhood, compare high-rises and find relevant properties without losing the connection to their agent.',
      needs: [
        { title: 'Brand identity and a cinematic first impression', body: 'I developed a cohesive brand kit with typography, a black-and-gold palette, imagery and page treatments; the moving landing-page hero pairs the downtown skyline and interiors with a property search.' },
        { title: 'MLS-connected search and featured listings', body: 'I configured the IDX search experience within her existing real estate platform, supporting filters for location, price, property type and bedrooms, and surfacing the client’s own listings alongside broader inventory.' },
        { title: 'A structured downtown building directory', body: 'I designed reusable building profiles with photography, overviews, quick facts and contact actions. Page routing links profiles to relevant listings, allowing buyers to compare buildings as well as individual properties.' },
        { title: 'Local SEO and personalized features', body: 'I created neighborhood and building content with descriptive titles, headings and page metadata, built personalized features, and connected relevant pages through contextual navigation.' },
      ],
      constraints: [
        'The existing real estate platform and MLS feed shaped the integration and layout choices. Listing images and details vary, so the interface needed to accommodate different content lengths.',
        'Client and brokerage branding needed to coexist. Building profiles and neighborhood guides use reusable layouts so the site can grow over time.',
      ],
      flow: ['Property search or neighborhood', 'Building directory', 'Building profile', 'Relevant MLS listings', 'Contact the agent'],
      lessons: [
        'Design around how people search for downtown real estate: location first, then the building, then the individual home.',
        'A shared visual system connects the landing page, editorial guides and functional listing views without compromising readability.',
        'Make agent contact actions accessible at the point of interest, rather than relying only on a separate contact page.',
      ],
    },
  },
  {
    slug: 'dj-ayla-simone',
    title: 'DJ Ayla Simone',
    subtitle: 'Music, events, bio and shop',
    kind: 'Live artist site',
    category: 'websites',
    role: 'Design and build',
    year: '2026',
    chip: { name: 'CRYSTAL NOIR', code: 'AB 19-1934', swatch: 'linear-gradient(160deg,#2a0710,#6b1e3a 55%,#f7cde7)', ink: '#fff' },
    summary:
      'An artist website with a built-in music player for the After Hours EP, events, a full bio, video and a merch shop, all in one link to send bookers and fans.',
    outcome: 'One link for music, bookings and merch.',
    tags: ['Web design', 'Music player', 'E-commerce', 'Responsive'],
    live: 'https://www.djaylasimone.com/',
    cover: { src: aylaHome, alt: 'DJ Ayla Simone home page: the artist name in large type beside a photo of her at the decks, on a dark background' },
    shots: [
      { src: aylaMusic, alt: 'Latest Tracks page with the After Hours EP cover and a track player', caption: 'Music player for the After Hours EP' },
      { src: aylaBio, alt: 'Bio page titled My Life is My Music with a long artist biography', caption: 'Bio for bookers and press' },
      { src: aylaBio2, alt: 'Bio teaser with a photo in front of a vinyl wall and a Read more button', caption: 'Bio teaser on the home page' },
      { src: aylaShows, alt: 'Upcoming shows list on the home page with dates, venues and Info buttons', caption: 'Upcoming shows on the home page' },
    ],
    caseStudy: {
      context:
        'Bookers, promoters and fans all need something different from a DJ. The site puts the music first, backs it with a bio bookers can trust, and keeps events, video and merch one tap away.',
      needs: [
        { title: 'Music front and center', body: 'A built-in player with the After Hours EP and a shareable playlist.' },
        { title: 'A story bookers trust', body: 'A bio covering residencies at Omnia, W Hotel and Hard Rock, plus work as a Billboard Music reporter.' },
        { title: 'Everything in one link', body: 'Home, music, events, bio, shop, contact and video in a single site with a cart for merch.' },
      ],
      constraints: [
        'New tracks and dates come often, so updates need to be quick.',
        'It has to look as good on a phone in a club as on a promoter’s laptop.',
      ],
      flow: ['Home', 'Music player', 'Events', 'Bio and press', 'Booking contact'],
      lessons: ['Lead with the music, then back it with the bio and press.'],
    },
    todo: ['Platform used', 'Launch date', 'Whether to add a press-kit redesign as a before and after'],
  },
  {
    slug: 'plan-and-figure',
    title: 'Plan & Figure',
    subtitle: 'Tasks, calculator and notes app',
    kind: 'Mobile and web app',
    category: 'apps',
    role: 'Product design, mobile development and testing',
    year: '2026',
    stack: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'Reanimated', 'Supabase', 'Node test runner'],
    coverPosition: 'center top',
    phoneShots: true,
    chip: { name: 'LIME TAPE', code: 'AB 13-0550', swatch: 'linear-gradient(160deg,#faf8f3,#d8f55b 55%,#4b2bff)', ink: '#111' },
    summary:
      'One app for what you jot down in a day: tasks that understand "tomorrow 5pm #family", a calculator with a running tape you can save to a note, and notes with reminders.',
    outcome: 'Runs on iOS, Android and the web from one TypeScript codebase.',
    tags: ['React Native', 'Natural-language input', 'Offline and sync', 'Unit tested'],
    live: 'https://planandfigure.com/',
    repo: 'https://github.com/spacegray/RN-To-Do-List',
    cover: { src: pfVertical, alt: 'Plan & Figure poster: the logo above three phones showing the calculator, tasks and notes screens' },
    hero: { src: pfLaptop, alt: 'Plan & Figure landing page on a laptop, surrounded by a paper checklist, sticky notes, a pen and a binder clip' },
    shots: [
      { src: pfHome, alt: 'Home screen asking What would you like to do, with Tasks, Calendar, Calc, Notes and Docs, and shortcuts to plan a trip, write a list or split a bill', caption: 'Home: one question, then straight to work' },
      { src: pfTasks, alt: 'Tasks screen with a typed task being read as a due time, tag and priority before it is added', caption: 'Quick add parses dates, times, #tags and !priority' },
      { src: pfCalc, alt: 'Calculator with a running tape reading 120 plus 24 is 144, divided by 4 is 36, and Save result, Save tape, Undo and Copy buttons', caption: 'Split a bill and keep the running tape' },
      { src: pfNotes, alt: 'Notes screen with a pinned note holding a saved calculation', caption: 'Save a calculation straight to a note' },
    ],
    video: { src: '/video/plan-and-figure-demo.mp4', poster: pfVertical, label: 'Silent demo of Plan & Figure on a phone: tasks, calculator, then notes', caption: 'Tasks, calculator and notes in 14 seconds. No sound.' },
    caseStudy: {
      context:
        'Plan & Figure (formerly Daypad) started in 2023 as a one-screen React Native tutorial to-do list. Version 2 is a full rebuild: new architecture, state layer, design system, features and tests, with the original commits kept in the history.',
      needs: [
        { title: 'Add a task as fast as you can type it', body: '"Call mom tomorrow 5pm #family !" gets its due time, tag and priority automatically, with a preview chip before you add it.' },
        { title: 'Math you can trust and reuse', body: 'Operator precedence, floating point noise removed, desk-calculator percent, 60-step undo, and one tap to save the result or the whole tape to a note.' },
        { title: 'Easy to learn', body: 'A "?" button on every screen walks through each control and explains how it works under the hood.' },
      ],
      constraints: [
        'Works offline, and syncs across devices when you sign in.',
        'Reminders are native notifications on phones and a banner plus browser notification on the web, behind one shared interface.',
        'Every animation respects the system reduce-motion setting.',
      ],
      flow: ['Quick add parser', 'Zustand stores', 'Tasks, Calc, Notes', 'Save tape to note', 'Reminders'],
      lessons: [
        'Keep logic pure and test it apart from the UI: the calculator is a reducer and the parser takes an injectable clock.',
        'One store per concern, read with selectors, so a key press on the calculator never re-renders the task list.',
        'Platform files instead of runtime checks for native versus web reminders.',
      ],
    },
  },
  {
    slug: 'neurotype-reader',
    title: 'Neurotype Reader',
    subtitle: 'Bionic reading app',
    kind: 'Web app',
    category: 'apps',
    role: 'Product design and full-stack development',
    year: '2026',
    stack: ['React 19', 'TypeScript', 'Vite', 'Cloudflare Workers', 'D1', 'Drizzle ORM'],
    coverPosition: 'center top',
    labelRight: true,
    chip: { name: 'VIOLET INK', code: 'AB 18-3838', swatch: 'linear-gradient(160deg,#9ba8e0,#c9a7e8 50%,#7a3fa6)', ink: '#fff' },
    summary:
      'A customizable reading workspace with a movable glass lens. Paste a passage or import an article, then adjust word emphasis, font, text size and appearance to make the reading experience your own.',
    outcome: 'A movable reading lens, adjustable typography and in-browser summaries.',
    tags: ['Accessibility', 'Full stack', 'Edge deploy', 'Typography'],
    live: 'https://neurotypereader.com/',
    repo: 'https://github.com/spacegray/Neuro-Reader',
    cover: { src: neuroVertical, alt: 'Neurotype Reader poster: A little emphasis, above a paper page where a green glass lens bolds the start of each word' },
    hero: { src: neuroHome, alt: 'Current Neurotype Reader homepage with the Reading ON Flow State headline and interactive sea-glass reading lens' },
    shots: [
      { src: neuroReader, alt: 'The current reading edition showing the movable glass lens over the built-in Bionic Reading guide, with emphasis, font, size and theme controls', caption: 'A movable reading lens with adjustable bold intensity, typography and appearance' },
      { src: neuroPhones, alt: 'Two phone views: the reading lens over a paper page, and the Chrome extension section headed Your lens. Everyday reading.', caption: 'On a phone: the lens, and the Chrome extension section' },
      { src: neuroDarkLens, alt: 'Feature film frame showing the dark reading guide with an adjustable glass lens', caption: 'Feature film: move and resize the lens in dark reading mode' },
      { src: neuroEditorialCover, alt: 'Editorial Neurotype Reader product artwork: Reading on your terms with a luminous sea-glass lens', caption: 'Editorial campaign artwork: Reading on your terms' },
    ],
    video: { src: '/video/neurotype-reader-demo.mp4', poster: neuroVertical, wide: { src: '/video/neurotype-reader-film.mp4', poster: neuroFilm }, label: 'Silent tour of Neurotype Reader: the reading lens, color themes, the Chrome extension, article search and focus audio', caption: 'The lens, themes, Chrome extension and focus audio in under a minute. No sound.' },
    caseStudy: {
      context:
        'Neurotype Reader explores a different way to read: bold word beginnings beneath a movable lens, with adjustable typography and appearance. Rather than prescribe one format, the workspace lets the reader choose their preferred settings.',
      needs: [
        { title: 'Tune it to the reader', body: 'Move or resize the lens over the passage, and adjust bold intensity, font, text size and appearance. Hide or reset the lens when you want a different reading view.' },
        { title: 'Bring your own reading', body: 'Paste text, load a sample passage or open a supported article link. The research shelf provides related reading to explore.' },
        { title: 'The gist without an AI service', body: 'An extractive summarizer pulls up to four key sentences in their original order, running entirely in the browser.' },
      ],
      constraints: [
        'Bold prefixes are calculated from Unicode letters and numbers, keeping the passage’s spacing and punctuation intact.',
        'The importer checks each redirect against supported publishers before extracting text.',
        'Music search falls back to curated feeds when the YouTube API quota runs out.',
      ],
      flow: ['Paste or import', 'Bold-prefix engine', 'Reading lens', 'Typography controls', 'Saved preferences (D1)'],
      lessons: [
        'Give readers controls, not a single “right” setting.',
        'Make every external service optional, so the core reader works with no keys at all.',
      ],
    },
  },
  {
    slug: 'goodfind',
    title: 'Goodfind',
    subtitle: 'Shopping discovery app',
    kind: 'Own product, in progress',
    category: 'apps',
    role: 'Product design and full-stack development',
    year: '2026',
    stack: ['JavaScript', 'Cloudflare Workers', 'D1', 'OpenAI Images API'],
    chip: { name: 'GOOD PLUM', code: 'AB 19-1725', swatch: 'linear-gradient(160deg,#3b1620,#5a2430 60%,#c5e36b)', ink: '#fff' },
    summary:
      'A shopping discovery app for the moment before checkout: compare finds across retailers, build shopping lists, and see real pieces styled on a photo in the AI Fitting Room.',
    outcome: 'AI try-on built to change the outfit, not the person.',
    tags: ['AI image editing', 'Prompt design', 'Full stack', 'Accessibility'],
    live: 'https://goodfindshopping.com/',
    repo: 'https://github.com/spacegray/Goodfind',
    cover: { src: goodfindVertical, alt: 'Goodfind on a tablet and phone: a shopping list with a sweatshirt, cargo pants, sneakers and a bag, and a page of curated finds' },
    deviceHero: true,
    hero: { src: goodfindDevices, alt: 'Goodfind on a laptop, tablet and phone: the Find your kind of good home page, a shopping list and The good edit' },
    shots: [
      { src: goodfindHome, wide: true, alt: 'Goodfind home page: Find your kind of good, with a search bar and a model in a white sweatshirt', caption: 'Home page: search, popular finds and the edit' },
    ],
    caseStudy: {
      context:
        'Shoppers bounce between retailer tabs to compare the same idea. Goodfind brings those finds into one space so people can compare, save and plan before they buy.',
      needs: [
        { title: 'Compare without the tab chaos', body: 'Select up to three listings and compare their details side by side. Unknown values are labeled as unknown rather than guessed.' },
        { title: 'Lists that turn into purchases', body: 'Shopping lists with multiple items, a search for each item, and saved snapshots.' },
        { title: 'See it on before buying', body: 'A Fitting Room that styles up to four real pieces on a photo, with links to every item in the look.' },
      ],
      constraints: [
        'Sample listings and AI previews are clearly labeled, so no one mistakes them for live offers or a fit guarantee.',
        'Live search is optional: it calls a shopping search provider only when a key is configured.',
        'Built mobile-first with keyboard-accessible controls and reduced-motion support.',
      ],
      flow: ['Search or browse', 'Compare up to three', 'Try it on', 'Save to lists and favorites', 'Group by retailer', 'Retailer link'],
      lessons: ['Label sample data honestly in the interface rather than dressing it up as real offers.'],
    },
    todo: ['Mobile screenshots'],
  },
];

export const earlierBuilds = [
  { title: 'HauteFinder', body: 'Social marketplace for new and used fashion. React, Flask, PostgreSQL.', repo: 'https://github.com/spacegray/haute-finder' },
  { title: 'AirbnBoats', body: 'Boat rental listings with reviews and user auth. React, Express, PostgreSQL.', repo: 'https://github.com/spacegray/AirbnBoats' },
  { title: 'PetOverflow', body: 'Team-built Q and A site with search autocomplete. Express, Sequelize.', repo: 'https://github.com/spacegray/pet-overflow' },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
