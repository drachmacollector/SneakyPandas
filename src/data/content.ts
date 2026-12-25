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
  about: {
    rail: "Who we are",
    railRight: "SneakyPandas",
    crest: "[ Crest of the panda clan ]",
    head: "SneakyPandas is Nakul and Siddhi: two developers who treat every website like a story worth unrolling",
    body: [
      "We are a web studio of two, working since 2025 and based, in every way that matters, in the browser. Nakul plans and builds the architecture; Siddhi sweats the interaction and the polish. Every project gets both of us, start to finish: two pandas, no juniors, no handoffs.",
      "We work across four arts: web experiences, web apps and platforms, commerce and CMS, and motion and brand systems. The aim is the same on all of them: sites you scroll twice.",
    ],
  },
  territory: {
    rail: "What you get",
    railRight: "Two pandas, one dojo",
    head: "Both of us on every build, and the keys are yours",
    body: "Four to eight weeks for a landmark site, a fixed quote after one conversation, thirty days of care after launch. You own the code, the files and the hosting, and it is built for Core Web Vitals and WCAG 2.2 AA.",
    capital: "Dojo",
    // one fact per province: 11 of them plus the dojo fill the 12 cells
    facts: [
      { label: "Studio", value: "Web studio of two" },
      { label: "Active", value: "2025", value2: "Now" },
      { label: "Crew", value: "2 pandas, 0 juniors" },
      { label: "Disciplines", value: "4 arts" },
      { label: "Home", value: "The browser" },
      { label: "Handoffs", value: "None, ever" },
      { label: "Check-ins", value: "Weekly, on a live link" },
      { label: "Weapons", value: "React, GSAP, TypeScript" },
      { label: "Dress code", value: "Black & white" },
      { label: "Motto", value: "Built quietly, shipped loudly" },
      { label: "Legacy", value: "Sites you scroll twice" },
    ] as Stat[],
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
    rail: "How we work",
    kicker: "How We",
    word: "Work",
    lead: "",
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
    lead: "",
  },
  pact: {
    rail: "Seal the deal",
    kicker: "Seal",
    word: "The deal",
    lead: "Every project ends with a seal. Tell us what you want built and we'll make it happen",
    terms: ["Both pandas, on every build", "Weekly progress on a live link", "Thirty days of care past launch"],
    pricingTitle: "What a pact costs",
    cta: "Stamp it",
    copy: "Copy",
    copied: "Copied",
    faqTitle: "Questions before the seal",
    faq: [
      {
        year: "Q1",
        title: "What do you cost?",
        body: "The figures above are where each tier starts; your exact quote comes after one conversation about scope. Deposit upfront, milestones after.",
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

/* ── the masters: two avatars side by side; a click opens the short profile ── */
export type Photo = { src: string; alt: string; pos?: string };
export type Profile = {
  id: "nakul" | "siddhi";
  panda: PandaVariant;
  mon: MonKind;
  kana: string;
  first: string;
  name: string;
  role: string;
  head: string;
  body: string;
  skills: string[];
  photo: Photo;
  /** small cursor preview */
  thumb: string;
};

export const profiles: Profile[] = [
  {
    id: "nakul",
    panda: "nakul",
    mon: "nakul",
    kana: "ナクル",
    first: "Nakul",
    name: "Nakul Bhadade",
    role: "The strategist",
    head: "Plans like a general, codes like one is watching.",
    body: "He plans the build, argues with the pixels and usually wins. If the site holds under pressure (deadlines, traffic, scope), that is Nakul.",
    skills: ["Architecture", "Performance", "Client calls"],
    photo: { src: "/people/nakul-suit.webp", alt: "Nakul Bhadade in a black suit and red tie, mid-conversation", pos: "72% 30%" },
    thumb: "/people/nakul-suit.webp",
  },
  {
    id: "siddhi",
    panda: "siddhi",
    mon: "siddhi",
    kana: "シッディ",
    first: "Siddhi",
    name: "Siddhi Dhoke",
    role: "The mischief",
    head: "Finds the detail you did not ask for, and hides it for you to find.",
    body: "If something on this page made you smile, assume it was Siddhi. The hover that answers back, the bug caught before you saw it. The code reviews are less gentle.",
    skills: ["Interaction", "Code review", "Polish"],
    photo: { src: "/people/siddhi-portrait.webp", alt: "Siddhi Dhoke smiling under fairy lights", pos: "50% 26%" },
    thumb: "/people/siddhi-portrait.webp",
  },
];

export const footer = {
  writeLabel: "Write to us",
  elsewhereLabel: "Elsewhere",
  rights: `SneakyPandas © ${new Date().getFullYear()}`,
};
