import type { ImageMetadata } from 'astro';
import { site } from './site';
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

import signalHero from '../assets/projects/signal-desk-hero.webp';
import resumeHero from '../assets/projects/resumerecut-hero.webp';
import crewstackHero from '../assets/projects/crewstack-hero.webp';
import signalDiagnosis from '../assets/projects/signal-desk-diagnosis.png';
import signalPending from '../assets/projects/signal-desk-pending.png';
import signalReconciled from '../assets/projects/signal-desk-reconciled.png';
import signalDuplicate from '../assets/projects/signal-desk-duplicate.png';
import signalTickets from '../assets/projects/signal-desk-ticketing.png';
import resumePosting from '../assets/projects/resumerecut-posting.png';
import resumeLeftOut from '../assets/projects/resumerecut-leftout.png';
import resumeOutreach from '../assets/projects/resumerecut-outreach.png';
import resumeExport from '../assets/projects/resumerecut-export.png';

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
  accessNote?: string; // Explicit access boundaries; no private links.
  inDevelopment?: boolean; // Concept and development-stage projects use appropriately qualified headings.
  inviteHref?: string; // An access inquiry, not a self-service invitation.
  cover: Shot;
  shots: Shot[];
  video?: Clip;
  caseStudy: {
    context: string;
    needs: { title: string; body: string }[];
    constraints: string[];
    flow: string[]; // simple data-flow / page-flow steps for the diagram
    architectureDetail?: string;
    verification?: { value: string; label: string; detail: string }[];
    verificationNote?: string;
    demo?: { title: string; body: string }[];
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
    slug: 'signal-desk',
    title: 'Signal Desk',
    subtitle: 'Integration reliability and incident operations',
    kind: 'Public demo · private source',
    category: 'apps',
    role: 'Solutions engineering, product design, full-stack development and reliability testing',
    year: '2026',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'PostgreSQL', 'Vercel Queues', 'Neon', 'GitHub Actions'],
    coverPosition: 'center top',
    labelRight: true,
    chip: { name: 'SIGNAL AMBER', code: 'AB 16-1145', swatch: 'linear-gradient(160deg,#20231e,#b77932 56%,#f6e4bb)', ink: '#fff' },
    summary:
      'An operational troubleshooting workspace that traces a failed order across systems, previews a correction, replays it safely and proves recovery with database-backed receipts.',
    outcome: 'Recovered orders retain one receiving record across retries and acknowledgment loss.',
    tags: ['Solutions engineering', 'API integration', 'Idempotency', 'Observability', 'PostgreSQL'],
    live: 'https://signal-desk-cyan-seven.vercel.app/',
    accessNote: 'Public, fictional-data demo with isolated visitor workspaces. Choose Demo login · fill & sign in. Source code and real operator accounts are private.',
    cover: { src: signalHero, alt: 'Luminous amber signal connecting two graphite modules' },
    hero: { src: signalHero, alt: 'Luminous amber signal connecting two graphite modules, an editorial illustration of restored connectivity' },
    shots: [
      { src: signalDiagnosis, wide: true, alt: 'Local fictional Signal Desk workspace with the rejected request, required status, correlation trace and recovery preview', caption: 'Local demo capture · investigate a failed integration contract before making a change.' },
      { src: signalPending, alt: 'Confirmation pending after lost acknowledgment; receiver evidence displays one saved fulfillment record', caption: 'Lost acknowledgment: the caller stays pending even when the fictional receiver saved a receipt.' },
      { src: signalReconciled, alt: 'Recovered state with the original failure retained, one fulfillment record and original receipt confirmed', caption: 'Receipt reconciliation confirms the original write without delivering the order again.' },
      { src: signalDuplicate, wide: true, alt: 'Duplicate prevention exercise complete: same operation key, same receipt, one fulfillment record', caption: 'The saved proof distinguishes a first delivery from a duplicate-safe retry.' },
      { src: signalTickets, wide: true, alt: 'Fictional Zendesk, ServiceNow and Jira destination cards and ticket attempt history', caption: 'Escalation workflow · vendor simulators only; no external service is contacted.' },
    ],
    caseStudy: {
      context:
        'An order is marked submitted upstream but never reaches fulfillment. An operator needs to understand which contract failed, select a safe fix, recover the order and explain the outcome to a stakeholder. Signal Desk models that end-to-end support and integration problem as a working full-stack application, not a static dashboard.',
      verification: [
        { value: '48', label: 'Fictional orders per visitor', detail: 'Each isolated workspace supports diagnosis, correction, reporting and reset without modifying another visitor’s data.' },
        { value: '320 + 252', label: 'Unit + integration checks', detail: 'The Dec. 29 release passed both suites, including actual PostgreSQL and worker coverage.' },
        { value: '43', label: 'Chrome browser suites', detail: 'The same release passed the browser catalog plus build, compiled-function and container checks.' },
        { value: '1', label: 'Receiving record', detail: 'Replayed operations retain the original receipt; concurrent duplicate requests and acknowledgment loss are tested.' },
      ],
      verificationNote: 'Documented December 29, 2026 release; the matching GitHub Actions run completed successfully. These are demo and test results, not customer production KPIs.',
      needs: [
        { title: 'Explain the failure with evidence', body: 'A searchable exception queue, expected-versus-received contract values and an Intake → Integration → Fulfillment trace share a correlation ID. Original failures remain visible after recovery.' },
        { title: 'Recover safely and prove the result', body: 'A payload preview requires operator confirmation. Durable operation keys, independently committed receiver receipts and a unique order constraint protect against duplicate fulfillment writes; receipt reconciliation handles a missing acknowledgment without redelivery.' },
        { title: 'Support the whole incident lifecycle', body: 'A historian relates latency, queue depth and connectivity to audit events. Alerts, incident ownership, runbooks, notification outbox and ticketing simulators let operators coordinate investigation and escalation with retained evidence.' },
        { title: 'Operate and teach the solution', body: 'Viewer, Operator and Admin roles, isolated demo sessions, queued PDF reports, freshness indicators and guided exercises make the system inspectable. The public demo includes a 22-step workspace tour and a reusable component gallery.' },
      ],
      constraints: [
        'All orders, companies and vendor connections are fictional. Slack, Zendesk, ServiceNow, Jira and external OAuth examples are labeled simulations; this is not a real enterprise integration.',
        'The local caller and receiver commit independently across HTTP but share a PostgreSQL cluster. The demonstrated invariant is one receiving record per order, not a universal exactly-once guarantee.',
        'The hosted demo runs on Vercel and Neon free tiers with on-demand consumers and visible-page polling. Retention is dry-run only; capacity limits may refuse new work while retaining existing evidence.',
        'The source repository and actual operator access remain private. Public visitors use their own fictional-data workspace.',
      ],
      flow: ['React investigation UI', 'Validated Node HTTP command', 'PostgreSQL intent + operation key', 'Worker / receiver delivery', 'Receipt + unique order constraint', 'Acknowledgment or reconciliation', 'Audit + live snapshot'],
      architectureDetail: 'Locally, separate web and worker processes use HTTP, independent transactions and PostgreSQL LISTEN/NOTIFY with SSE. The hosted adapter uses Vercel Queues to carry IDs, leased consumers and visible-page polling; PostgreSQL remains the source of truth for durable jobs, receipts, evidence and saved reports.',
      demo: [
        { title: 'Find the contract mismatch', body: 'Open the public demo, enter with Demo login · fill & sign in and navigate to Investigation. Select ORD-10482; compare SUBMITTED with READY_FOR_FULFILLMENT and confirm zero receiving records.' },
        { title: 'Correct and replay', body: 'Select READY_FOR_FULFILLMENT, review the proposed payload and confirm the replay. Look for 0 → 1 in the saved attempt proof, a receipt and the retained original failure.' },
        { title: 'Demonstrate retry safety', body: 'Replay the same operation and compare 1 → 1, the same operation key and receipt. Inspect the duplicate-prevention scenario’s saved evidence.' },
        { title: 'Handle an ambiguous failure', body: 'Use ORD-10481 or the lost-acknowledgment scenario. Save the receiver receipt while losing the response; refresh to see pending confirmation, then reconcile the original receipt without another write.' },
        { title: 'Show operational follow-through', body: 'Explore the historian, alert and incident views; demonstrate role-aware actions, simulated ticket escalation and evidence-linked completion reports. Reset only your visitor workspace if needed.' },
      ],
      lessons: [
        'Translate integration failures into an operator-readable diagnosis, not only an HTTP error.',
        'Persist intent before delivery; separate unknown acknowledgment from failure, and make retries safe through durable keys and database constraints.',
        'Treat freshness, permissions, regression tests and recovery drills as part of the product rather than afterthoughts.',
      ],
    },
  },
  {
    slug: 'resumerecut',
    title: 'ResumeRecut',
    subtitle: 'Evidence-grounded AI document generation',
    kind: 'Private beta',
    category: 'apps',
    role: 'Product design, full-stack engineering, AI workflow design and evaluation',
    year: '2026',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL / Supabase', 'Better Auth', 'Anthropic SDK', 'Zod', 'Inngest', 'Vitest', 'Vercel'],
    coverPosition: 'center top',
    labelRight: true,
    chip: { name: 'VERIFIED OXBLOOD', code: 'AB 19-1535', swatch: 'linear-gradient(160deg,#421e22,#9a3e2e 56%,#e9d8c2)', ink: '#fff' },
    summary:
      'A guided résumé-tailoring and application workspace that grounds AI suggestions in candidate-confirmed evidence, checks generated claims against evidence and flags unsupported suggestions for review.',
    outcome: '909 passing tests and an independent, evidence-based claim-verification pipeline.',
    tags: ['Full stack', 'AI evaluation', 'Data isolation', 'Document generation', 'Human-in-the-loop'],
    accessNote: 'Private beta. This case study uses synthetic candidate screens; no app or source link is offered here.',
    cover: { src: resumeHero, alt: 'Clear glass magnifier over textured ivory paper against an oxblood background' },
    hero: { src: resumeHero, alt: 'Clear glass magnifier over textured ivory paper against an oxblood background, an editorial illustration of evidence-grounded editing' },
    shots: [
      { src: resumePosting, alt: 'Posting requirements assessed against confirmed facts with an apply verdict and explicit gaps', caption: 'Analyze the posting against evidence, rather than filling every keyword.' },
      { src: resumeLeftOut, alt: 'Left out list identifying unsupported or overstated résumé lines and why each was excluded', caption: 'Unsupported or contradictory claims are retained as review items, not invented.' },
      { src: resumeOutreach, wide: true, alt: 'Outreach draft flags an unbacked quantity and requires author acknowledgment before copying or opening mail', caption: 'Human review gates copy and mail actions; the app never sends the message.' },
      { src: resumeExport, wide: true, alt: 'Synthetic résumé preview with applicant tracking check, export choices and an unresolved cover-letter blank', caption: 'A shared layout and explicit review checks govern document export.' },
    ],
    caseStudy: {
      context:
        'Résumé tailoring is a high-trust workflow: a fluent model can turn a real achievement into a fabricated number, title or keyword. ResumeRecut treats evidence as a product requirement. It converts source documents into confirmed facts, compares them with a role and generates a defensible application kit while leaving factual authority with the candidate.',
      verification: [
        { value: '909', label: 'Tests passed', detail: 'All 76 Vitest files passed in the Dec. 24 GitHub Actions run, with a real PostgreSQL 17 instance per test run.' },
        { value: '26', label: 'Authored evaluation cases', detail: '20 development cases and six held-out edge cases use synthetic candidates and planted claim drift.' },
        { value: '802 / 825', label: 'Live evaluation checks', detail: 'Documented fact-audit and posting-decode evaluation across repeated cases; not a universal hallucination rate.' },
        { value: '16', label: 'SQL migrations', detail: 'Row-level security, owner-paired foreign keys, immutable document versions and conflict protection are implemented in the data layer.' },
      ],
      verificationNote: 'Dec. 24, 2026 CI also passed format, lint, typecheck and build. Live AI evaluation results are separately documented, not inferred from CI.',
      needs: [
        { title: 'Make evidence traceable', body: 'Ingest DOCX, PDF or pasted text; flag parsing coverage gaps, audit numbered source lines and require the candidate to confirm, correct or exclude facts. Generated suggestions must cite confirmed fact IDs.' },
        { title: 'Make AI output fail closed', body: 'Zod validates model responses. Deterministic code checks source citations, dates, titles, numbers and keyword eligibility; a separate model call checks clause-level support. Failed suggestions get one repair attempt, then become questions.' },
        { title: 'Keep documents and accounts isolated', body: 'Google OAuth provides account authentication. PostgreSQL row-level security and owner-paired foreign keys enforce cross-account boundaries. Version history, optimistic conflict checks, ID-only background jobs and redacted, time-limited run logs support safe operation.' },
        { title: 'Deliver an application kit without losing authorship', body: 'Ten single-column designs share a structured document model for preview, Word, PDF and text. The same evidence supports cover letters and outreach; unbacked user edits require review, unfilled letter blanks block export, and mailing remains user-controlled.' },
      ],
      constraints: [
        'The goal is no unsupported generated claim reaching the candidate, not a guarantee that every possible AI error is eliminated. Evaluation includes held-out cases and adversarial source text.',
        'An independent verification call adds latency and tokens; Inngest supports idempotent jobs, bounded retries and per-user concurrency without holding database transactions open during model calls.',
        'ATS-oriented checks and single-column reading order do not guarantee acceptance by a particular applicant tracking system or a hiring outcome.',
        'The product is in private beta; the repository is private. Screens and evaluation cases use fabricated candidate details; no real résumé or account is exposed.',
      ],
      flow: ['Source parsing + coverage', 'Fact audit + human confirmation', 'Job posting decode', 'AI suggestions with fact IDs', 'Deterministic rules + separate verifier', 'Accept / repair / ask', 'Versioned document + gated export'],
      architectureDetail: 'Next.js server actions validate sessions and inputs; a restricted database role sets the user context before PostgreSQL applies row-level security. Durable Inngest jobs carry identifiers only. The AI layer rebuilds inputs, checks their hash, parses model JSON through Zod and verifies claims before short writes; a structured document feeds Tiptap editing and the three export formats.',
      demo: [
        { title: 'Import and audit', body: 'In an authorized session using the synthetic Jordan Ellis fixture, upload a source or paste text, inspect parser coverage and confirm the source-cited facts.' },
        { title: 'Decode the opportunity', body: 'Add an invented job posting. Show the requirements, evidence matches, genuine gaps and the application verdict.' },
        { title: 'Inspect the safety controls', body: 'Review suggestions with fact IDs and the Left out list. Demonstrate how an unsupported number or changed title becomes a question or is excluded instead of silently added.' },
        { title: 'Review, edit and export', body: 'Select a one-column style; review the letter and outreach, resolve unbacked edits or blanks, then export Word, PDF or plain text from the same structured document.' },
        { title: 'Explain the architecture', body: 'Walk through the offline synthetic reference suite, real-database isolation tests and held-out evaluation strategy. This walkthrough requires an authorized session; the case-study screens remain viewable without access.' },
      ],
      lessons: [
        'Treat AI as a proposer; deterministic constraints and human-confirmed evidence govern what the product may claim.',
        'Protect user data at the database boundary and preserve source versions so citations remain reproducible.',
        'Measure the right errors: falsely verified facts are more harmful than asking a candidate an extra question, even if an aggregate score rises.',
      ],
    },
  },
  {
    slug: 'crewstack',
    title: 'CrewStack',
    subtitle: 'Workforce coordination, from request to reconciliation',
    kind: 'In development',
    category: 'apps',
    role: 'Product design, solutions engineering and full-stack prototyping',
    year: '2026',
    chip: { name: 'FIELD SIGNAL', code: 'AB 18-0622', swatch: 'linear-gradient(150deg,#171e18,#405443 58%,#b8c96b)', ink: '#fff' },
    summary: 'A connected workforce operations platform being developed for customers, workers and staffing teams. The product brings crew requests, scheduling, dispatch, time approvals and weekly reconciliation into one coordinated workflow.',
    outcome: 'Development-stage product · early access inquiries welcome.',
    tags: ['Multi-role workflows', 'Scheduling & dispatch', 'Operational systems'],
    inDevelopment: true,
    inviteHref: `mailto:${site.email}?subject=${encodeURIComponent('CrewStack early access request')}&body=${encodeURIComponent('Hi Ayla,\n\nI would like to request an invite to CrewStack.\n\nName / company:\nHow I would use CrewStack:\n\nThank you!')}`,
    accessNote: 'Currently in development. Request an invite to express interest in early access; an inquiry does not grant access. Product and source links are not public. Payroll, payment, identity and compliance scenarios described here are simulated, not connected to live providers.',
    cover: { src: crewstackHero, alt: 'A crew coordinating work in a modern production and staging space' },
    hero: { src: crewstackHero, alt: 'A crew coordinating work in a modern production and staging space', caption: 'Concept imagery · CrewStack is currently in development.' },
    shots: [],
    caseStudy: {
      context: 'Staffing operations span customers, workers and agency teams. Requests, assignment changes, hours and approvals can become fragmented across separate tools. CrewStack is being developed to connect the three roles in a shared workflow, with a focus on operational clarity and handoffs.',
      needs: [
        { title: 'Capture crew requirements', body: 'Give customers a clear way to request workers with role, schedule, location and staffing requirements, then track changes.' },
        { title: 'Coordinate coverage across roles', body: 'Connect worker discovery and scheduling with agency dispatch and replacement workflows so staffing teams can respond to changes.' },
        { title: 'Close the loop on hours', body: 'Bring time tracking, manager approvals and weekly reconciliation into a traceable workflow that maps back to the original assignment.' },
      ],
      constraints: [
        'Development-stage product; features and interface details may change before release.',
        'Design for role-based authorization and durable operational records across the customer, worker and agency interfaces.',
        'Demo scenarios use synthetic data. Payroll, payment, identity and compliance are simulated rather than live integrations.',
      ],
      flow: ['Customer crew request', 'Worker discovery + schedule', 'Agency dispatch + replacement', 'Time tracking + approval', 'Weekly reconciliation'],
      architectureDetail: 'The development direction connects three role-specific interfaces around persistent shared records for requests, shifts, assignments and approval states. The focus is on explicit ownership, secure access boundaries and recoverable operational handoffs. This describes the planned architecture, not independently verified production performance.',
      demo: [
        { title: 'Customer: submit a crew request', body: 'Create a staffing request with the work details and staffing needs; follow its progress as the agency coordinates coverage.' },
        { title: 'Worker: discover and schedule shifts', body: 'Explore available opportunities, review shift requirements and manage the worker schedule.' },
        { title: 'Agency: dispatch and replace', body: 'Coordinate assignments, identify uncovered shifts and work through an assignment replacement scenario.' },
        { title: 'Manager: review time and approve', body: 'Trace hours to their corresponding assignments and review time records before approval.' },
        { title: 'Operations: reconcile the week', body: 'Review approved hours and reconciliation exceptions in a simulated payroll workflow; no real funds are transferred.' },
      ],
      lessons: [
        'Treat handoffs between roles as first-class product and data-model decisions.',
        'Build operational tools around exception handling and visibility, not only the happy path.',
        'Keep simulated payment and compliance workflows explicitly separate from live integrations.',
      ],
    },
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
    cover: { src: pfVertical, alt: 'Plan & Figure poster: the logo and a leather planner above three phones showing the calculator, tasks and notes screens' },
    hero: { src: pfLaptop, alt: 'Plan & Figure on a laptop and a phone: a planner page of tasks beside the week ahead, and a calculator with its running tape' },
    shots: [
      { src: pfHome, alt: 'Home screen with a leather planner and the question What would you like to do, above Tasks, Calendar, Calc, Notes and Docs, and shortcuts to plan a trip, write a list, split a bill or convert', caption: 'Home: one question, then straight to work' },
      { src: pfTasks, alt: 'Tasks screen with a typed task being read as a due time, tag and priority before it is added', caption: 'Quick add parses dates, times, #tags and !priority' },
      { src: pfCalc, alt: 'Calculator with a running tape reading 120 plus 24 is 144, divided by 4 is 36, and Save, Tip, percent off, Undo and Copy buttons', caption: 'Split a bill and keep the running tape' },
      { src: pfNotes, alt: 'Notes screen with a pinned note holding a saved calculation', caption: 'Save a calculation straight to a note' },
    ],
    video: { src: '/video/plan-and-figure-demo.mp4', poster: pfVertical, label: 'Silent demo of Plan & Figure on a phone: adding and checking off a task, splitting a bill, saving it to a note, then the docs templates', caption: 'Add a task, split a bill and save it to a note in 22 seconds. No sound.' },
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
