/**
 * Every visitor-facing string on the site. Edit copy here, never in components.
 * Voice: the panda narrator — confident, playful, a little mischievous.
 * Japanese is garnish only (kana under the names); never load-bearing.
 */
import type { PatternKind } from "../art/Patterns";
import type { MonKind } from "../art/Mon";
import type { PandaVariant } from "../art/PandaWarrior";

export type Stat = { label: string; value: string; value2?: string };
export type Card = { title: string; body: string; items?: string[]; pattern: PatternKind };
export type Row = { year: string; title: string; body: string; images?: { src: string; alt: string; pos?: string }[]; note?: string };

export const nav = {
  menu: "Menu",
  close: "Close",
  work: "Work",
  contact: "Contact",
  menuCards: [
    { dest: "top" as const, name: ["Sneaky", "Pandas"], meta: "The studio", mon: "studio" as MonKind },
    { dest: "nakul" as const, name: ["Nakul", "Bhadade"], meta: "The strategist", mon: "nakul" as MonKind },
    { dest: "siddhi" as const, name: ["Siddhi", "Dhoke"], meta: "The mischief", mon: "siddhi" as MonKind },
  ],
};

/* ── home ──────────────────────────────────────────────────────────────── */
export const home = {
  hero: {
    kana: "こっそりパンダ",
    lines: ["Sneaky", "Pandas"],
    railLeft: "The studio",
    railRight: "A two-panda web studio",
  },
  biodata: {
    rail: "Biodata",
    crest: "[ Crest of the panda clan ]",
    stats: [
      { label: "Position", value: "Web studio of two" },
      { label: "Active", value: "2025", value2: "Now" },
      { label: "Capital", value: "The browser" },
      { label: "Crew", value: "2 pandas, 0 juniors" },
      { label: "Disciplines", value: "4 arts" },
      { label: "Legacy", value: "Sites you scroll twice" },
    ] as Stat[],
  },
  statement: {
    rail: "Introduction",
    head: "SneakyPandas is Nakul and Siddhi — two developers who treat every website like a story worth unrolling",
  },
  territory: {
    rail: "Capital / Base",
    railRight: "The browser",
    head: "We set up camp in the browser and never left",
    body: "Two pandas, one dojo, every time zone. We take a small number of projects and give each one both of our full attention: no juniors, no handoffs, no “the team will get back to you.” We are the team.",
    capital: "Dojo",
    regions: [
      "Landing",
      "SaaS",
      "Storefront",
      "Portfolio",
      "Dashboard",
      "CMS",
      "E-learning",
      "Motion",
      "Booking",
      "Campaign",
      "Docs",
      "Brand",
      "Press kit",
      "Web app",
      "Launch",
    ],
  },
  arts: {
    rail: "The arts",
    kicker: "The",
    word: "Arts",
    lead: "Four disciplines. One standard: if it ships with our seal on it, it's work we'd sign twice.",
    cards: [
      {
        title: "Web experiences",
        body: "Marketing sites, portfolios, launches. The kind of site that makes scrolling the show.",
        items: ["Landing & campaign sites", "Scroll-story pages", "Portfolio sites"],
        pattern: "orbit",
      },
      {
        title: "Web apps & platforms",
        body: "Dashboards, portals, e-learning: software people actually log back into.",
        items: ["SaaS frontends", "Learning platforms", "Internal tools"],
        pattern: "blocks",
      },
      {
        title: "Commerce & CMS",
        body: "Stores and content systems your team can edit without calling us. (Call us anyway, we're nice.)",
        items: ["Storefronts", "Headless CMS", "Payment flows"],
        pattern: "coins",
      },
      {
        title: "Motion & brand systems",
        body: "Design systems and animation languages, written in code, not in a PDF.",
        items: ["Design tokens", "GSAP motion systems", "Component libraries"],
        pattern: "waves",
      },
    ] as Card[],
  },
  marquee: ["Web experiences", "Platforms", "Commerce", "Motion", "Brand systems"],
  conquests: {
    rail: "The conquests",
    kicker: "The",
    word: "Conquests",
    lead: "Scrolls we've already signed. Two are real and live; the rest are concept pieces, shown so you can see how we'd treat yours, and labelled so nobody's fooled.",
    concept: "Concept piece",
    live: "Visit the live site",
  },
  way: {
    rail: "The way",
    kicker: "The",
    word: "Way",
    lead: "From first message to launch, the path has five stones. No mystery, no “process™”.",
    steps: [
      { kanji: "一", title: "The brief", body: "Tell us what you're building and what haunts you about it. A paragraph is enough." },
      { kanji: "二", title: "One conversation", body: "Both of us, one call. You'll know by the end of it whether we're your pandas." },
      { kanji: "三", title: "The quiet middle", body: "Design and build, with room to think. Real progress weekly, on a live link, not slideware." },
      { kanji: "四", title: "The reveal", body: "Staging link, your notes, our polish. We argue with pixels so you don't have to." },
      { kanji: "五", title: "Launch + one moon", body: "We ship it, then stay close for thirty days. Launches wobble; we hold." },
    ],
  },
  masters: {
    rail: "The masters",
    railRight: "Nakul & Siddhi",
    kicker: "Meet the",
    word: "Masters",
    lead: "Two pandas, two very different suits of armour. Same seal on everything we ship.",
  },
  pact: {
    rail: "Seal the pact",
    kicker: "Seal",
    word: "The pact",
    lead: "Every scroll ends with a seal. Tell us what you're building; we read everything, usually twice.",
    terms: ["Both pandas, on every build", "Weekly progress on a live link", "Thirty days of care past launch"],
    pricingTitle: "What a pact costs",
    pricingCaveat: "Sample figures. The real number comes after one conversation. Deposit upfront, milestones after.",
    cta: "Stamp it",
    copy: "Copy",
    copied: "Copied",
    faqTitle: "Questions before the seal",
    faq: [
      {
        year: "Q1",
        title: "What do you cost?",
        body: "The tier figures above are samples; the real number comes after one conversation about scope. Deposit upfront, milestones after.",
      },
      {
        year: "Q2",
        title: "How long will my site take?",
        body: "A landmark site: four to eight weeks. A platform: longer. We'd rather be honest than fast.",
      },
      {
        year: "Q3",
        title: "Who actually does the work?",
        body: "Us. Both of us, on everything. Nothing gets handed off, because there's nobody to hand it to.",
      },
      {
        year: "Q4",
        title: "Do you only make Japanese-looking sites?",
        body: "No. This scroll is ours. Yours will look like you. That's the job.",
      },
    ] as Row[],
  },
};

/* ── the masters: both founder profiles live on the home page ──────────── */
export type Photo = { src: string; alt: string; pos?: string };
export type Profile = {
  id: "nakul" | "siddhi";
  panda: PandaVariant;
  mon: MonKind;
  kana: string;
  lines: [string, string];
  role: string;
  crest: string;
  armour: string;
  head: string;
  body: string;
  stats: Stat[];
  weapons: { title: string; body: string }[];
  photo: Photo;
  /** small cursor preview + extra shots in the strip */
  thumb: string;
  strip: Photo[];
};

export const profiles: Profile[] = [
  {
    id: "nakul",
    panda: "nakul",
    mon: "nakul",
    kana: "ナクル・バダデ",
    lines: ["Nakul", "Bhadade"],
    role: "The strategist",
    crest: "[ Crest of the strategist ]",
    armour: "Armour: the general. Iron court-hat helmet, crescent crest, red lacquered plates.",
    head: "Nakul plans like a general and codes like he's being watched by one",
    body: "He plans the build, argues with the pixels, and usually wins. If the site holds together under pressure — deadlines, traffic, scope — that's Nakul's doing. Chairs a mean committee, too.",
    stats: [
      { label: "Position", value: "Co-founder" },
      { label: "Rank", value: "The strategist" },
      { label: "On every build", value: "Plan, build, hold" },
      { label: "Legacy", value: "Sites that hold" },
    ],
    weapons: [
      { title: "The battle plan", body: "Scope, sequence and architecture before a single pixel moves." },
      { title: "The long siege", body: "Performance budgets and the unglamorous work that keeps a launch standing." },
      { title: "The war council", body: "One calm voice on client calls. Decisions get made, written down and kept." },
    ],
    photo: { src: "/people/nakul-suit.webp", alt: "Nakul Bhadade in a black suit and red tie, mid-conversation", pos: "72% 30%" },
    thumb: "/people/nakul-suit.webp",
    strip: [
      { src: "/people/nakul-presenting.webp", alt: "Nakul presenting at a whiteboard", pos: "50% 30%" },
      { src: "/people/nakul-profile.webp", alt: "Nakul thinking, pen raised", pos: "40% 40%" },
      { src: "/people/nakul-desk.webp", alt: "Nakul at a desk with a laptop and gavel", pos: "50% 30%" },
    ],
  },
  {
    id: "siddhi",
    panda: "siddhi",
    mon: "siddhi",
    kana: "シッディ・ドーケ",
    lines: ["Siddhi", "Dhoke"],
    role: "The mischief",
    crest: "[ Crest of the mischief ]",
    armour: "Armour: the shinobi. Hood, steel brow plate, a shuriken and a blade over the shoulder.",
    head: "Siddhi finds the detail you didn't ask for and hides it where you'll smile when you find it",
    body: "If something on this page made you smile, assume it was Siddhi. The hover that answers back, the empty state with a joke in it, the bug caught before you ever saw it. The code reviews are less gentle.",
    stats: [
      { label: "Position", value: "Co-founder" },
      { label: "Rank", value: "The mischief" },
      { label: "On every build", value: "Find it, hide it, polish" },
      { label: "Legacy", value: "Sites that wink" },
    ],
    weapons: [
      { title: "The hidden detail", body: "Micro-interactions, easter eggs and the small moments that make a site feel alive." },
      { title: "The sharp review", body: "Code reviews that catch the bug, the edge case and the naming crime before they ship." },
      { title: "The second look", body: "Every screen, every state, every device. Polish is looking one more time than everyone else." },
    ],
    photo: { src: "/people/siddhi-portrait.webp", alt: "Siddhi Dhoke smiling under fairy lights", pos: "50% 26%" },
    thumb: "/people/siddhi-portrait.webp",
    strip: [{ src: "/people/siddhi-candid.webp", alt: "Siddhi laughing, holding a drink", pos: "50% 30%" }],
  },
];

export const footer = {
  writeLabel: "Write to us",
  elsewhereLabel: "Elsewhere",
  rights: `SneakyPandas © ${new Date().getFullYear()}`,
};
