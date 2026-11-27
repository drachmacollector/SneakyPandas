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
    { route: "home" as const, name: ["Sneaky", "Pandas"], meta: "The studio", mon: "studio" as MonKind },
    { route: "nakul" as const, name: ["Nakul", "Bhadade"], meta: "The strategist", mon: "nakul" as MonKind },
    { route: "siddhi" as const, name: ["Siddhi", "Dhoke"], meta: "The mischief", mon: "siddhi" as MonKind },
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
    body: "There are only two of us. That's not the fine print, that's the product. Strictly speaking, pandas don't belong in Japanese paintings. We snuck in. It's kind of our whole thing.",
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
    rail: "Explore more",
    railRight: "The masters",
    kicker: "Meet the",
    word: "Masters",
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

/* ── founders ──────────────────────────────────────────────────────────── */
export type FounderPage = {
  id: "nakul" | "siddhi";
  panda: PandaVariant;
  mon: MonKind;
  kana: string;
  lines: [string, string];
  role: string;
  crest: string;
  stats: Stat[];
  statement: { head: string; body: string };
  mask: { head: string; body: string; photo: string; pos: string; alt: string };
  weapons: { lead: string; cards: Card[] };
  code: { lead: string; rows: Row[] };
};

export const founderPages: Record<"nakul" | "siddhi", FounderPage> = {
  nakul: {
    id: "nakul",
    panda: "nakul",
    mon: "nakul",
    kana: "ナクル・バダデ",
    lines: ["Nakul", "Bhadade"],
    role: "The strategist",
    crest: "[ Crest of the strategist ]",
    stats: [
      { label: "Position", value: "Co-founder" },
      { label: "Rank", value: "The strategist" },
      { label: "Capital", value: "The war room" },
      { label: "On every build", value: "Plan, build, hold" },
      { label: "Side quest", value: "Chairs a mean committee" },
      { label: "Legacy", value: "Sites that hold" },
    ],
    statement: {
      head: "Nakul plans like a general and codes like he's being watched by one",
      body: "He plans the build, argues with the pixels, and usually wins. If the site holds together under pressure — deadlines, traffic, scope — that's Nakul's doing.",
    },
    mask: {
      head: "The panda behind the mask",
      body: "Under the helmet: a developer who'd rather draw the map before the march. Calm on calls, stubborn about structure, and the reason your launch date is the launch date.",
      photo: "/people/nakul-suit.webp",
      pos: "72% 30%",
      alt: "Nakul Bhadade in a black suit and red tie, mid-conversation",
    },
    weapons: {
      lead: "Every campaign needs someone holding the map. These are the tools he reaches for first.",
      cards: [
        { title: "The battle plan", body: "Scope, sequence and architecture before a single pixel moves. Every build starts as a map.", pattern: "blocks" },
        { title: "The long siege", body: "Performance budgets, sturdy data flows and the unglamorous work that keeps a launch standing.", pattern: "gourd" },
        { title: "The war council", body: "One calm voice on client calls. Decisions get made, written down and kept.", pattern: "eclipse" },
      ],
    },
    code: {
      lead: "The rules he builds by. Click one open.",
      rows: [
        {
          year: "01",
          title: "Draw the map first",
          body: "Before a line of code: what are we building, for whom, and in what order. A one-page plan saves a month of rework.",
          images: [{ src: "/people/nakul-presenting.webp", alt: "Nakul presenting at a whiteboard", pos: "50% 30%" }],
        },
        {
          year: "02",
          title: "Pressure is a spec",
          body: "Deadlines, traffic spikes and scope creep aren't surprises; they're requirements. Plan for them on day one.",
          images: [{ src: "/people/nakul-profile.webp", alt: "Nakul thinking, pen raised", pos: "40% 40%" }],
        },
        {
          year: "03",
          title: "Run a tight room",
          body: "Short calls, clear notes, one decision-maker per question. The committee habit, applied to software.",
          images: [{ src: "/people/nakul-desk.webp", alt: "Nakul at a desk with a laptop and gavel", pos: "50% 35%" }],
        },
        {
          year: "04",
          title: "Ship, then stay",
          body: "Launch is the middle of the story. The thirty days after it are where a site earns trust.",
        },
      ],
    },
  },
  siddhi: {
    id: "siddhi",
    panda: "siddhi",
    mon: "siddhi",
    kana: "シッディ・ドーケ",
    lines: ["Siddhi", "Dhoke"],
    role: "The mischief",
    crest: "[ Crest of the mischief ]",
    stats: [
      { label: "Position", value: "Co-founder" },
      { label: "Rank", value: "The mischief" },
      { label: "Capital", value: "The details" },
      { label: "On every build", value: "Find it, hide it, polish" },
      { label: "Code reviews", value: "Less gentle" },
      { label: "Legacy", value: "Sites that wink" },
    ],
    statement: {
      head: "Siddhi finds the detail you didn't ask for and hides it where you'll smile when you find it",
      body: "If something on this page made you smile, assume it was Siddhi. The code reviews are less gentle.",
    },
    mask: {
      head: "The panda behind the mask",
      body: "Under the headband: a developer with an eye for the thing nobody specced. The hover that answers back, the empty state with a joke in it, the bug caught before you ever saw it.",
      photo: "/people/siddhi-portrait.webp",
      pos: "50% 28%",
      alt: "Siddhi Dhoke smiling under fairy lights",
    },
    weapons: {
      lead: "Mischief is a discipline. These are the tricks in the sleeve.",
      cards: [
        { title: "The hidden detail", body: "Micro-interactions, easter eggs and the small moments that make a site feel alive.", pattern: "orbit" },
        { title: "The sharp review", body: "Code reviews that catch the bug, the edge case and the naming crime before they ship.", pattern: "eclipse" },
        { title: "The second look", body: "Every screen, every state, every device. Polish is just looking one more time than everyone else.", pattern: "waves" },
      ],
    },
    code: {
      lead: "The rules of mischief. Click one open.",
      rows: [
        {
          year: "01",
          title: "Hide one thing per page",
          body: "Every page gets one detail that rewards the curious. Nobody has to find it. Somebody always does.",
          images: [{ src: "/people/siddhi-candid.webp", alt: "Siddhi laughing, holding a drink", pos: "50% 30%" }],
        },
        {
          year: "02",
          title: "Review like you mean it",
          body: "Kind to people, ruthless to code. A review that only says “LGTM” didn't happen.",
        },
        {
          year: "03",
          title: "Every state is a screen",
          body: "Loading, empty, error, success: the states nobody designs are the ones users remember.",
          images: [{ src: "/people/siddhi-portrait.webp", alt: "Siddhi in a blue top under fairy lights", pos: "50% 25%" }],
        },
        {
          year: "04",
          title: "Delight is not decoration",
          body: "A joke that slows someone down is a bug. Mischief only ships when it also makes the site easier to use.",
        },
      ],
    },
  },
};

export const footer = {
  writeLabel: "Write to us",
  elsewhereLabel: "Elsewhere",
  rights: `SneakyPandas © ${new Date().getFullYear()}`,
};
