// The "What are you building?" selector. Each entry re-themes the section (see [data-theme] in global.css).
export type Industry = {
  id: 'realestate' | 'artist' | 'restaurant' | 'shop' | 'ai';
  label: string;
  code: string;
  swatch: string; // CSS background for the chip tab
  kicker: string;
  title: string;
  subtitle: string;
  intro: string;
  needs: { title: string; body: string }[];
  projectSlug?: string; // links to a case study and pulls screenshots
};

export const industries: Industry[] = [
  {
    id: 'restaurant',
    label: 'Restaurant',
    code: 'AB 19-5420',
    swatch: 'linear-gradient(135deg,#0b3a2e,#1e6b52 60%,#c9a55b)',
    kicker: 'Concept site · live demo',
    title: 'Restaurant and lounge websites',
    subtitle: 'Hours, menus and reservations',
    intro: 'Case study: Malachite, a wood-fired kitchen and late-night lounge. What restaurants need, and how this site delivers it:',
    needs: [
      { title: '"Are you open?" answered first', body: 'A live Tonight card with kitchen hours, bar hours and the next free table.' },
      { title: 'Booking without friction', body: 'Four steps from date to confirmed, one-handed on a phone, with private dining for bigger parties.' },
      { title: 'A menu you can update yourself', body: 'Menu, hours and events live in simple data files, and search engines and maps read them correctly.' },
    ],
    projectSlug: 'malachite',
  },
  {
    id: 'realestate',
    label: 'Real estate',
    code: 'AB 16-1144',
    swatch: 'linear-gradient(135deg,#3a2c1e,#d7b77a 55%,#1e1812)',
    kicker: 'Live client site · brand, design and development',
    title: 'Luxury real estate websites',
    subtitle: 'Brand kit, MLS search and local SEO',
    intro: 'Case study: Lanna Parker, JD. A custom brand and search experience for downtown San Diego real estate.',
    needs: [
      { title: 'MLS search and client listings', body: 'Search by location, price, beds and property type directly from the homepage, and browse the agent’s own listings.' },
      { title: 'Custom brand kit and personalized features', body: 'A black-and-gold brand kit pairs editorial typography and cinematic downtown imagery with personalized features.' },
      { title: 'Local SEO', body: 'A dedicated building directory, reusable building profiles and neighborhood guides support local SEO and route visitors to relevant listings.' },
    ],
    projectSlug: 'real-estate-website',
  },
  {
    id: 'artist',
    label: 'Artist / DJ',
    code: 'AB 19-1934',
    swatch: 'linear-gradient(135deg,#2a0710,#7a2a4a 55%,#f7cde7)',
    kicker: 'Live artist site · designed and built',
    title: 'Artist and DJ websites',
    subtitle: 'Music, events, bio, shop',
    intro: 'Case study: DJ Ayla Simone. What artists need, and how this site delivers it:',
    needs: [
      { title: 'Music front and center', body: 'A built-in player for the After Hours EP, with a shareable playlist.' },
      { title: 'A story bookers trust', body: 'A bio covering residencies at Omnia, W Hotel and Hard Rock, plus Billboard work.' },
      { title: 'Everything in one link', body: 'Events, video, a merch shop and contact in a single site.' },
    ],
    projectSlug: 'dj-ayla-simone',
  },
  {
    id: 'shop',
    label: 'Shop / app',
    code: 'AB 19-1725',
    swatch: 'linear-gradient(135deg,#3b1620,#5a2430 60%,#c5e36b)',
    kicker: 'Own product · in progress',
    title: 'Shopping and product apps',
    subtitle: 'Compare, save and style',
    intro: 'Case study: Goodfind, a shopping discovery app. What shops and product teams need, and how it approaches them:',
    needs: [
      { title: 'Comparison that builds trust', body: 'Side-by-side comparison of up to three items, with unknown details labeled honestly.' },
      { title: 'Lists that turn into purchases', body: 'Shopping lists, favorites grouped by retailer, and saved snapshots.' },
      { title: 'Accessible from the start', body: 'Mobile-first, keyboard-accessible controls and reduced-motion support.' },
    ],
    projectSlug: 'goodfind',
  },
  {
    id: 'ai',
    label: 'AI for your business',
    code: 'AB 18-3949',
    swatch: 'linear-gradient(135deg,#1b2bd6 0 60%,#ff6b1a 60%)',
    kicker: 'Agentic AI',
    title: 'Agents that handle the busywork',
    subtitle: 'Built with Claude, approved by you',
    intro: 'Where an agent can take work off your plate:',
    needs: [
      { title: 'Inbox triage', body: 'Sort new inquiries, pull out the details that matter, and flag what needs you today.' },
      { title: 'Drafts, not sends', body: 'Quotes and replies drafted in your voice and held for your review before anything goes out.' },
      { title: 'Connected to your tools', body: 'Email, calendar, documents and your website, wired together with MCP.' },
    ],
  },
];
